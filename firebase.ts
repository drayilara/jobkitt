// firebase.js (or firebase.ts)

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration using environment variables

const firebaseConfig = {
  apiKey: "AIzaSyAv7IOzHUGE-r0i0pgk1N0oes07eeR1Kd0",
  authDomain: "jobkitt-f2af4.firebaseapp.com",
  projectId: "jobkitt-f2af4",
  storageBucket: "jobkitt-f2af4.appspot.com",
  messagingSenderId: "275487990551",
  appId: "1:275487990551:web:84bda8d5aa69c7bb9e0d52",
  measurementId: "G-DXET9MTP21"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

// Config for Magic Link Sign in
// TODO: Change to live url
export const actionCodeSettings = {
  url:
    process.env.FIREBASE_VERIFY_AUTH_IN_APP_DOMAIN ||
    (process.env.NODE_ENV === "development" && "http://localhost:3000/auth/verify-authentication") ||
    "https://jobkitt.com/auth/verify-authentication",
  handleCodeInApp: true,
};



export { app, auth, firestore, storage };
