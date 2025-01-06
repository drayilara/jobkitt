/* @ts-nocheck */
import serviceAccount from "@/app/api/serviceAccount.json";
import admin from "firebase-admin";

// Check if the Firebase Admin app is already initialized
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();
const auth = admin.auth();
const storage = admin.storage()

export { db, auth, storage };
