# Configurar el panel con Firebase

El dashboard está en `/admin/`. La captura de visitas empieza después de completar estos pasos. Usa Firebase JavaScript SDK 13.5.1 desde el CDN oficial.

## 1. Crear el proyecto y la app web

1. Entra a [Firebase Console](https://console.firebase.google.com/) y crea un proyecto.
2. En la vista general del proyecto, agrega una aplicación web (`</>`). Puedes omitir Firebase Hosting porque el sitio ya se publica en Netlify.
3. Copia los valores de la configuración web (`apiKey`, `authDomain`, `projectId` y `appId`).
4. Abre `js/firebase-config.js` y reemplaza los valores `REEMPLAZAR_...`. Cambia también `adminEmail` por el correo exacto que usarás para entrar al panel.
5. La configuración web se entrega al navegador y no es una contraseña. La protección de la información la hacen las reglas de Firestore.

## 2. Crear Firestore

1. Firebase Console → **Firestore Database** → **Crear base de datos**.
2. Elige producción y una ubicación cercana a tus visitantes.
3. En la pestaña **Reglas**, pega estas reglas. Sustituye el correo de ejemplo por el mismo correo puesto en `adminEmail`:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /analytics_events/{eventId} {
      allow read: if request.auth != null
        && request.auth.token.email == 'admin@tudominio.com';
      allow create: if request.resource.data.keys().hasOnly([
          'type', 'page', 'device', 'sessionId', 'createdAt', 'target', 'destination', 'seconds'
        ])
        && request.resource.data.keys().hasAll(['type', 'page', 'device', 'sessionId', 'createdAt'])
        && request.resource.data.type in ['visit', 'click', 'dwell']
        && request.resource.data.page is string
        && request.resource.data.page.size() <= 200
        && request.resource.data.device in ['Móvil', 'PC']
        && request.resource.data.sessionId is string
        && request.resource.data.sessionId.size() <= 80
        && request.resource.data.createdAt is timestamp
        && (request.resource.data.type != 'click' || (
          request.resource.data.keys().hasAll(['target', 'destination'])
          && request.resource.data.target is string
          && request.resource.data.destination is string
          && request.resource.data.target.size() <= 80
          && request.resource.data.destination.size() <= 200
        ))
        && (request.resource.data.type != 'dwell' || (
          request.resource.data.keys().hasAll(['seconds'])
          && request.resource.data.seconds is number
          && request.resource.data.seconds >= 1
          && request.resource.data.seconds <= 120
        ));
      allow update, delete: if false;
    }
  }
}
```

4. Pulsa **Publicar**. Los visitantes pueden crear eventos limitados por estas reglas; solo el correo administrador puede leerlos.

## 3. Activar inicio de sesión

1. Firebase Console → **Authentication** → **Comenzar**.
2. En **Proveedores de acceso**, activa **Correo electrónico/contraseña**.
3. En **Usuarios**, agrega el usuario administrador con el mismo correo de `adminEmail` y una contraseña fuerte.
4. En **Configuración** → **Dominios autorizados**, verifica que aparezca el dominio publicado del sitio (por ejemplo, `mariocastillosv.com`). Agrega el dominio de Netlify si también lo usarás.

## 4. Publicar y verificar

1. Publica los cambios del sitio en Netlify.
2. Abre el sitio publicado en otra pestaña. Cada carga registra una visita; los clics en enlaces y controles registran una interacción; el tiempo se envía en intervalos de 30 segundos y al salir o cambiar de pestaña.
3. Abre `https://TU-DOMINIO/admin/`, inicia sesión y confirma que aparecen los eventos. La tabla se actualiza en tiempo real.
4. En Firebase Console → **Firestore** → `analytics_events` puedes verificar los documentos.

## Si aparece un error de lectura

- `permission-denied`: confirma que publicaste las reglas de arriba. El correo de la condición `request.auth.token.email` debe coincidir exactamente con `adminEmail` en `js/firebase-config.js` y con el usuario autenticado.
- `failed-precondition`: confirma que Firestore ya está creado y que `projectId` en la configuración web apunta a ese mismo proyecto.
- Si no hay errores pero no hay filas, abre el sitio público en otra pestaña y recárgalo. Después revisa si aparece `analytics_events` en Firestore.

## Qué registra

Se guardan tipo de evento, ruta, hora del servidor, dispositivo (Móvil/PC), un identificador temporal de sesión, destino de clic sin parámetros de URL y segundos de actividad visible. La vista de la misma página se cuenta una vez cada 10 minutos en el mismo perfil de navegador, incluso si se recarga o se abren varias pestañas. No se guarda IP, nombre, correo de visitantes ni texto escrito en formularios. El promedio del panel se calcula sobre las sesiones con eventos de tiempo recibidos para el día seleccionado; una visita muy corta puede no generar duración.

La IP no está disponible directamente para JavaScript en el navegador. Obtenerla necesitaría una función de servidor o consultar un servicio externo. Para evitar duplicados por recargas en el mismo dispositivo, el sitio usa el almacenamiento local del navegador; borrar los datos del navegador o cambiar de navegador permite que se cuente de nuevo.

Elige un día con el selector o los botones de día anterior/siguiente. El panel escucha todos los eventos de esa fecha en tiempo real y pagina la tabla de 10 en 10. Las reglas no permiten borrar ni modificar los documentos desde la aplicación, y no hay una política de expiración configurada; los registros históricos se consultan seleccionando su día. El panel no recorta la consulta a los últimos 500 eventos.

Revisa el volumen y el uso de Firestore en Firebase Console. Cada visita, clic y bloque de tiempo genera una escritura.
