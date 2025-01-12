const serviceAccount = require("./service-account.json");
const admin = require("firebase-admin");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();
const auth = admin.auth();
const storage = admin.storage();
const bucket = storage.bucket("jobkitt-f2af4.appspot.com");

module.exports = { db, auth, storage, bucket };
