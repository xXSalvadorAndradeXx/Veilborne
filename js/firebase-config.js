// Copia aquí la configuración de tu aplicación web de Firebase.
// Firebase API keys identifican el proyecto; las reglas de Firestore protegen los datos.
export const firebaseConfig = {
  apiKey: "AIzaSyBKcBNj3vudWAMR4P_Qukrz6H2K4BhDUlA",
  authDomain: "mariocast-a1c7a.firebaseapp.com",
  projectId: "mariocast-a1c7a",
  storageBucket: "mariocast-a1c7a.firebasestorage.app",
  messagingSenderId: "836112066072",
  appId: "1:836112066072:web:c855bfe9537247c801856d",
  measurementId: "G-BNVM25MSRR"
};

export const adminEmail = 'andrade7089@gmail.com';
export const firebaseConfigured = !Object.values(firebaseConfig).some(value => value.startsWith('REEMPLAZAR')) && !adminEmail.startsWith('REEMPLAZAR');
