import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

// TODO: Substitua pelas suas credenciais do Firebase Console
// Para obter estas credenciais:
// 1. Acesse https://console.firebase.google.com/
// 2. Crie um novo projeto ou selecione um existente
// 3. Vá em Project Settings > General
// 4. Em "Your apps", clique no ícone da web (</>)
// 5. Copie a configuração aqui
const firebaseConfig = {
  apiKey: "AIzaSyDOHMlJdju-HpTHPWeUQb3rmLYZq-P56C0",
  authDomain: "lg-locador-facil.firebaseapp.com",
  projectId: "lg-locador-facil",
  storageBucket: "lg-locador-facil.firebasestorage.app",
  messagingSenderId: "642965664367",
  appId: "1:642965664367:web:5284b624de39a5a7a8d39a"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
export const db = getFirestore(app);
