import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Substitua pelas suas credenciais do Firebase Console
// Para obter estas credenciais:
// 1. Acesse https://console.firebase.google.com/
// 2. Crie um novo projeto ou selecione um existente
// 3. Vá em Project Settings > General
// 4. Em "Your apps", clique no ícone da web (</>)
// 5. Copie a configuração aqui
const firebaseConfig = {
  apiKey: "AIzaSyByl57hPGOt_HkCX2ZPkc_MFgPW2lOuhdg",
  authDomain: "fake-door-proprietario-facil.firebaseapp.com",
  projectId: "fake-door-proprietario-facil",
  storageBucket: "fake-door-proprietario-facil.firebasestorage.app",
  messagingSenderId: "603347424375",
  appId: "1:603347424375:web:7a6160d1e627a78a182272"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
