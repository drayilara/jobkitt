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
  orderBy,
  increment,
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
  const userResumesQuery = query(
    resumesCollection,
    where("userId", "==", userId)
  );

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

export const createNewChat = async (userId, chatName = "New Chat") => {
  try {
    const chatRef = await addDoc(collection(db, "chats"), {
      userId,
      name: chatName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log("New chat created with ID:", chatRef.id);
    return chatRef.id;
  } catch (error) {
    console.error("Error creating new chat:", error);
    throw new Error("Failed to create new chat");
  }
};

export const updateChatMessages = async (chatId, messages) => {
  try {
    const removeUndefinedFields = (obj) => {
      return Object.fromEntries(
        Object.entries(obj).filter(([_, value]) => value !== undefined)
      );
    };
    const filteredMessages = messages.map(removeUndefinedFields);
    console.log({ chatId, filteredMessages });
    const chatRef = doc(db, "chats", chatId);
    await setDoc(chatRef, { messages: filteredMessages }, { merge: true });
    console.log(`Messages updated for chat ${chatId}.`);
  } catch (error) {
    console.error("Error updating messages:", error);
    throw new Error("Failed to update messages");
  }
};

export const fetchChatMessages = async (chatId) => {
  try {
    const chatRef = doc(db, "chats", chatId);
    const chatSnapshot = await getDoc(chatRef);

    if (chatSnapshot.exists()) {
      const chatData = chatSnapshot.data();
      console.log("Chat data:", chatData);
      return chatData.messages || [];
    } else {
      console.warn("No chat found with the given ID.");
      return [];
    }
  } catch (error) {
    console.error("Error fetching chat messages:", error);
    throw new Error("Failed to fetch chat messages");
  }
};

export const fetchUserChats = async (userId) => {
  try {
    const chatsCollection = collection(db, "chats");
    const userChatsQuery = query(
      chatsCollection,
      where("userId", "==", userId),
      orderBy("updatedAt", "desc")
    );

    const querySnapshot = await getDocs(userChatsQuery);
    const chats = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return chats;
  } catch (error) {
    console.error("Error fetching user chats:", error);
    throw new Error("Failed to fetch user chats");
  }
};

export const updateChatField = async (chatId, field, value) => {
  try {
    const chatRef = doc(db, "chats", chatId);
    await updateDoc(chatRef, {
      [field]: value,
    });
    console.log(`Chat ${field} updated for chat ${chatId}.`);
  } catch (error) {
    console.error("Error updating chat name:", error);
    throw new Error("Failed to update chat name");
  }
};

// Analytics Interface
interface UserAnalytics {
  howManyResumesCreated: number;
  howManyTimesDownloadedResume: number;
  useAI: number;
  switchTemplate: number;
  useOtherPreviewTools: number;
  howManyTimesReturnedToApp: number;
}

// Initialize analytics for new user
export const initializeUserAnalytics = async (userId: string) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      analytics: {
        howManyResumesCreated: 0,
        howManyTimesDownloadedResume: 0,
        useAI: 0,
        switchTemplate: 0,
        useOtherPreviewTools: 0,
        howManyTimesReturnedToApp: 0,
      },
    });
  } catch (error) {
    console.error("Error initializing analytics:", error);
  }
};

// export const updateUserSectionsOrder = async (
//   userId,
//   resumeId,
//   sectionsOrder
// ) => {
//   console.log(userId, resumeId, sectionsOrder);
//   if (!userId || !resumeId) return;
//   try {
//     const resumeRef = doc(db, "resumes", resumeId);
//     await updateDoc(resumeRef, { sectionsOrder });
//     console.log("Sections order updated successfully.");
//   } catch (error) {
//     console.error("Error updating sections order:", error);
//   }
// };

export const updateUserSectionsOrder = async (
  userId,
  resumeId,
  sectionsOrder
) => {
  console.log("🔹 Received Params:", { userId, resumeId, sectionsOrder });

  if (!userId || !resumeId) {
    console.warn("⚠️ Missing userId or resumeId. Skipping update.");
    return;
  }

  try {
    const resumeRef = doc(db, "resumes", resumeId);

    // Fetch the current data before updating (optional for debugging)
    const resumeSnap = await getDoc(resumeRef);
    if (resumeSnap.exists()) {
      console.log(
        " Existing sectionsOrder in Firestore:",
        resumeSnap.data().sectionsOrder
      );
    } else {
      console.warn(" Resume document does not exist in Firestore.");
    }

    // Update Firestore
    await updateDoc(resumeRef, { sectionsOrder });

    // Fetch the updated data to verify (optional for debugging)
    const updatedSnap = await getDoc(resumeRef);
    console.log(
      " Updated sectionsOrder in Firestore:",
      updatedSnap.data().sectionsOrder
    );

    console.log(" Sections order updated successfully.");
  } catch (error) {
    console.error(" Error updating sections order:", error);
  }
};

export const fetchResumeSectionsOrder = async (userId, resumeId) => {
  try {
    const resumeRef = doc(db, "resumes", resumeId);
    const resumeSnap = await getDoc(resumeRef);
    if (resumeSnap.exists() && resumeSnap.data().sectionsOrder) {
      console.log("🔹 Fetched sectionsOrder:", resumeSnap.data().sectionsOrder);
      return resumeSnap.data().sectionsOrder;
    }
    return null;
  } catch (error) {
    console.error("Error fetching sections order:", error);
    return null;
  }
};

// Generic function to increment analytics
export const incrementAnalytics = async (
  userId: string,
  field: keyof UserAnalytics
) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      [`analytics.${field}`]: increment(1),
    });

    // Fetch and log the updated analytics
    // const updatedDoc = await getDoc(userRef);
    // if (updatedDoc.exists()) {
    //   const analytics = updatedDoc.data()?.analytics;
    //   console.log('Updated Analytics:', {
    //     field,
    //     value: analytics[field],
    //     allAnalytics: analytics
    //   });
    // }
  } catch (error) {
    console.error(`Error incrementing ${field}:`, error);
  }
};

// Specific tracking functions
export const trackResumeCreation = async (userId: string) => {
  await incrementAnalytics(userId, "howManyResumesCreated");
};

export const trackResumeDownload = async (userId: string) => {
  await incrementAnalytics(userId, "howManyTimesDownloadedResume");
};

export const trackAIUse = async (userId: string) => {
  await incrementAnalytics(userId, "useAI");
};

export const trackTemplateSwitch = async (userId: string) => {
  await incrementAnalytics(userId, "switchTemplate");
};

export const trackPreviewToolUse = async (userId: string) => {
  await incrementAnalytics(userId, "useOtherPreviewTools");
};

export const trackAppReturn = async (userId: string) => {
  const LAST_VISIT_KEY = `last_visit_${userId}`;
  const currentTime = new Date().getTime();
  const lastVisit = sessionStorage.getItem(LAST_VISIT_KEY);

  if (!lastVisit || currentTime - parseInt(lastVisit) > 30 * 60 * 1000) {
    await incrementAnalytics(userId, "howManyTimesReturnedToApp");
  }

  sessionStorage.setItem(LAST_VISIT_KEY, currentTime.toString());
};

// Fetch analytics for a specific user
export const fetchUserAnalytics = async (userId: string) => {
  try {
    const userRef = doc(db, "users", userId);
    const userDoc = await getDoc(userRef);
    if (userDoc.exists()) {
      return userDoc.data()?.analytics || null;
    }
    return null;
  } catch (error) {
    console.error("Error fetching user analytics:", error);
    return null;
  }
};
