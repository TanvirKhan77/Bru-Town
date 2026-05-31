import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmhuXRv5Azv5SchDLRhRLp6JQsxIgqOmE",
  authDomain: "bru-town.firebaseapp.com",
  projectId: "bru-town",
  storageBucket: "bru-town.firebasestorage.app",
  messagingSenderId: "950708830351",
  appId: "1:950708830351:web:c99d4d7a302a16cd4530fa",
  measurementId: "G-7JK10MZQNB"
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (typeof window !== "undefined") {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
