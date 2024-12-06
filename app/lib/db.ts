import { getFirestore, collection, doc, addDoc, getDocs, updateDoc, deleteDoc, query, where, serverTimestamp } from "firebase/firestore";
import {firestore as db} from "@/firebase";

export const createResume = async (resumeData) => {
  const docRef = await addDoc(collection(db, 'resumes'), {
    ...resumeData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};
