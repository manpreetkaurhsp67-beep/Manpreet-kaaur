import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDsRCsWp6kxZbEfvVp73wr_UY_MXiJkni0",
  authDomain: "mealmaster-a1ee1.firebaseapp.com",
  projectId: "mealmaster-a1ee1",
  storageBucket: "mealmaster-a1ee1.firebasestorage.app",
  messagingSenderId: "1065071348432",
  appId: "1:1065071348432:web:7b6ff420a806a5b4d32cd5",
  measurementId: "G-RGLX4V9CYP"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)
export const auth = getAuth(app)