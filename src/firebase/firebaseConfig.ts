import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDyZEa0CXQoIVZHS9Ck9HXK3DRK1fdA-Z0",
  authDomain: "rentacar-80501.firebaseapp.com",
  projectId: "rentacar-80501",
  storageBucket: "rentacar-80501.firebasestorage.app",
  messagingSenderId: "1076215492323",
  appId: "1:1076215492323:web:33ba79a6d362e073bd5fd6",
};

// Firebase App
const app = initializeApp(firebaseConfig);

// Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;