import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // NEW

const firebaseConfig = {
  apiKey: import.meta.vite.FIREBASE_API_KEY,
  authDomain: import.meta.vite.FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.vite.FIREBASE_PROJECT_ID,
  storageBucket: import.meta.vite.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.vite.FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.vite.FIREBASE_APP_ID
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // NEW
