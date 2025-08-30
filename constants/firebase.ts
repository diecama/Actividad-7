import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// IMPORTANT: Replace with your own Firebase configuration
const firebaseConfig = {
  "projectId": "citaya-pphsm",
  "appId": "1:38658102223:web:d1b2ac753efd5b09aab8ba",
  "storageBucket": "citaya-pphsm.appspot.com",
  "apiKey": "AIzaSyBEdnSKhUsf6DDHVwdxXFOd54HPy34XnGc",
  "authDomain": "citaya-pphsm.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "38658102223"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

