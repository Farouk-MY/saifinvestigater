import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyArSH6C1YKI3jmfHEH5Fiu2LIAuVPyyu3M",
  authDomain: "shkoun-amalha.firebaseapp.com",
  projectId: "shkoun-amalha",
  storageBucket: "shkoun-amalha.firebasestorage.app",
  messagingSenderId: "1012295606106",
  appId: "1:1012295606106:web:368fb7ee462ed505f95d63"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
