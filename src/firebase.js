// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCg4RtJsJh6Lr4oLR1N4wFvaO1ok_ILmgM",
  authDomain: "personal-expence-tracker-8c8ee.firebaseapp.com",
  projectId: "personal-expence-tracker-8c8ee",
  storageBucket: "personal-expence-tracker-8c8ee.firebasestorage.app",
  messagingSenderId: "491207535504",
  appId: "1:491207535504:web:c1d47b5cc8784c3d92e115",
  measurementId: "G-M49JJDTGGD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export after initialization
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("✅ Firebase Initialized Successfully - Project:", firebaseConfig.projectId);