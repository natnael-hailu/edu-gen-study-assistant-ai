import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCj-Ke9v_gFC8T0IX4th8ZvFaMO__yOyic",
  authDomain: "edugenius-ai-study-assis-45336.firebaseapp.com",
  projectId: "edugenius-ai-study-assis-45336",
  storageBucket: "edugenius-ai-study-assis-45336.firebasestorage.app",
  messagingSenderId: "980146116163",
  appId: "1:980146116163:web:13a67edc8a00218489a6f6",
  measurementId: "G-1KBXGZTNC7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
