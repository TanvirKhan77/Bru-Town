import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
import { Firestore, getFirestore } from "firebase/firestore";
import { Auth, getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCmhuXRv5Azv5SchDLRhRLp6JQsxIgqOmE",
  authDomain: "bru-town.firebaseapp.com",
  projectId: "bru-town",
  storageBucket: "bru-town.firebasestorage.app",
  messagingSenderId: "950708830351",
  appId: "1:950708830351:web:6dfef512e69051414530fa",
  measurementId: "G-BW6SJCQGG9"
};

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

if (typeof window !== "undefined") {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

export { app, auth, db };
