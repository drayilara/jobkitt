import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { firestore as db, storage } from "@/firebase";
import { ref, deleteObject } from "firebase/storage";
import _ from "lodash";

export const createResume = async (resumeData) => {
  const docRef = await addDoc(collection(db, "resumes"), {
    jobDescription: resumeData.jobDescription,
    tailorMode: resumeData.tailorMode,
    method: resumeData.method,
    title: resumeData.title,
    userId: resumeData.userId,
    createdAt: serverTimestamp(),
    resumeData: resumeData.resumeData,
  });
  return docRef.id;
};

export const updateResumeHtml = async (
  resumeId,
  htmlContent,
  pendingDownload = false
) => {
  try {
    await updateDoc(doc(db, "resumes", resumeId), {
      html: htmlContent,
      pendingDownload,
    });
    console.log(`Resume ${resumeId} updated.`);
  } catch (error) {
    console.error("Failed to update resume:", error);
    throw new Error("Update failed.");
  }
};

export const handleAutoSaveForm = _.debounce(
  async (formValues, resumeId, setResumeSaveState) => {
    console.log("Auto-saving form...", formValues);
    setResumeSaveState("saving");
    const resumeRef = doc(db, "resumes", resumeId);
    await setDoc(resumeRef, { resumeData: formValues }, { merge: true });
    setResumeSaveState("saved");
  },
  1000
);

export const fetchResumeData = async (resumeId, field) => {
  try {
    const resumeRef = doc(db, "resumes", resumeId);
    const resumeSnapshot = await getDoc(resumeRef);

    if (resumeSnapshot.exists()) {
      const data = resumeSnapshot.data();
      console.log("Document data:", data);
      return data[field] ?? null;
    } else {
      console.warn("No resume found with the given ID.");
      return null;
    }
  } catch (error) {
    console.error("Error fetching resume data:", error);
    throw error;
  }
};


export const updateResume = async (resumeId, field, value) => {
  try {
    console.log("Updating template at the top level...");
    const resumeRef = doc(db, "resumes", resumeId);
      await updateDoc(resumeRef, {
        [field]: value,
      });
  } catch (error) {
    console.error("Error updating template:", error);
    throw error;
  }
};

export const updateUser = async (userId, field, value) => {
  try {
    console.log("Updating user at the top level...");
    const userRef = doc(db, "users", userId);
      await updateDoc(userRef, {
        [field]: value,
      });
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

export const fetchUserResumes = async (userId) => {
  const resumesCollection = collection(db, "resumes");
  const userResumesQuery = query(resumesCollection, where("userId", "==", userId));

  try {
    const querySnapshot = await getDocs(userResumesQuery);
    const resumes = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return resumes;
  } catch (error) {
    console.error("Error fetching resumes:", error);
    throw new Error("Failed to fetch resumes");
  }
};

export const deleteResumeById = async (id) => {
  if (!id) {
    throw new Error("No resume id provided");
  }

  try {
    const resumeDocRef = doc(db, "resumes", id);
    const previewImageRef = ref(storage, `resume-previews/${id}/preview.png`);
    try {
      await deleteObject(previewImageRef);
      console.log("Preview image deleted successfully.");
    } catch (error) {
      console.error("Error deleting preview image:", error);
      throw new Error("Failed to delete the preview image");
    }

    await deleteDoc(resumeDocRef);
    console.log("Resume document deleted successfully.");

    return true;
  } catch (error) {
    console.error("Error deleting resume:", error);
    throw new Error("Failed to delete the resume");
  }
};


export const deleteResumeTmp = async () => {
  try {
    const previewImageRef = ref(storage, `tmp/resume.pdf`);

    await deleteObject(previewImageRef);
    console.log("Preview image deleted successfully.");
    console.log("Resume document deleted successfully.");

    return true;
  } catch (error) {
    console.error("Error deleting resume:", error);
    throw new Error("Failed to delete the resume or preview image");
  }
};


