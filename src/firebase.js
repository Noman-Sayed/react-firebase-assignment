
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDOOxBVLJZbTz8gdySBC2EPlUttGPBtu_o",
  authDomain: "react-firebase-assignmen-a652b.firebaseapp.com",
  projectId: "react-firebase-assignmen-a652b",
  storageBucket: "react-firebase-assignmen-a652b.firebasestorage.app",
  messagingSenderId: "738139421084",
  appId: "1:738139421084:web:7bcc2a63b2ecff47ceb059"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);
