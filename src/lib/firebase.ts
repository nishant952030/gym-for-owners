// src/lib/firebase.ts
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD0-G-qS1LJOlc0-gZiPXPXqVG9SMq88YU",
  authDomain: "gymm-cb958.firebaseapp.com",
  projectId: "gymm-cb958",
  storageBucket: "gymm-cb958.firebasestorage.app",
  messagingSenderId: "925439131268",
  appId: "1:925439131268:web:9b71fceab72379d050ccd1",
  measurementId: "G-ZZ2Y49W57H"
};

// Prevent re-initialization in hot reload
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
