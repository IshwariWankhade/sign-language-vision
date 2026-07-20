import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "sign-language-vision.firebaseapp.com",
  projectId: "sign-language-vision",
  storageBucket: "sign-language-vision.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGE_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase Core
const app = initializeApp(firebaseConfig);

// Initialize modern modular services
export const auth = getAuth(app);
export const db = getFirestore(app);