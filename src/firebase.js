// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBTb83AbhCmXXUL431Juw0FU07Z1-pbPpc",
  authDomain: "shayartu-cf735.firebaseapp.com",
  projectId: "shayartu-cf735",
  storageBucket: "shayartu-cf735.appspot.com",
  messagingSenderId: "538231951768",
  appId: "1:538231951768:web:b41a578abfddf943589bed"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
