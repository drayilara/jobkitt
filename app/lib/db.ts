import { getFirestore, collection, doc, addDoc, getDocs, updateDoc, deleteDoc, query, where, serverTimestamp } from "firebase/firestore";
import {firestore as db} from "@/firebase";

export const createResume = async (resumeData) => {
  const docRef = await addDoc(collection(db, 'resumes'), {
    ...resumeData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};


export const updateResumeHtml = async (resumeId, htmlContent, pendingDownload = false) => {
  try {
    await updateDoc(doc(db, "resumes", resumeId), { html: htmlContent, pendingDownload });
    console.log(`Resume ${resumeId} updated.`);
  } catch (error) {
    console.error("Failed to update resume:", error);
    throw new Error("Update failed.");
  }
};
