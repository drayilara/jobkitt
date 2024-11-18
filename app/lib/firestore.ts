/* We will eventually deprecate this file, for now ALL db queries will live in db.ts */

import { firestore } from '@/firebase';
import { doc, setDoc, updateDoc } from 'firebase/firestore';

export async function setDocument(
  path: string,
  data: any,
  merge: boolean = false
) {
  const reference = doc(firestore, 'users', path);
  return await setDoc(reference, data, { merge });
}

export async function updateDocument(path: string, data: any) {
  const reference = doc(firestore, 'users', path);
  return await updateDoc(reference, data);
}
