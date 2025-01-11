import serviceAccount from "@/app/api/serviceAccount.json";
import admin from "firebase-admin";

// Check if the Firebase Admin app is already initialized
if (!admin.apps.length) {
  admin.initializeApp({
    /* @ts-ignore */
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();
const auth = admin.auth();
const storage = admin.storage();
const bucket = storage.bucket("jobkitt-f2af4.appspot.com");

export { db, auth, storage, bucket };
