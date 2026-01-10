// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase configuration — prefer Vite env vars (create a `.env` at project root)
// Example `.env` entries (restart dev server after adding):
// VITE_FIREBASE_API_KEY=...
// VITE_FIREBASE_AUTH_DOMAIN=...
// VITE_FIREBASE_PROJECT_ID=...
// VITE_FIREBASE_STORAGE_BUCKET=...
// VITE_FIREBASE_MESSAGING_SENDER_ID=...
// VITE_FIREBASE_APP_ID=...
// VITE_FIREBASE_MEASUREMENT_ID=...

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAKCPtamxcbznf35mI1qlGarW1GrBinqzU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "e-commerce-fd4af.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "e-commerce-fd4af",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "e-commerce-fd4af.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "420965529510",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:420965529510:web:de643989326ca36f9e8167",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-KEW2YGKQW3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, analytics }