import { useEffect } from "react";
import html2canvas from "html2canvas";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { firestore, storage } from "@/firebase";
import generateHtml from "@/app/lib/generateHtml";
import { useWatch } from "react-hook-form";
import _ from "lodash";

const useSaveResumePreview = (resumeId, toolbarProps, control, template) => {
  const watchedFields = useWatch({ control }); // Watches the entire form

  // Generate preview as blob and HTML
  const generatePreview = async () => {
    const resumeElement = document.getElementById("resume-container");
    if (resumeElement) {
      const canvas = await html2canvas(resumeElement);
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      const html = generateHtml();
      return { blob, html };
    }
    return { blob: null, html: null };
  };

  // Save the preview and HTML to Firebase
  const saveToFirebase = async (blob, html) => {
    if (blob && html) {
      const storageRef = ref(storage, `resume-previews/${resumeId}/preview.png`);
      const snapshot = await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(snapshot.ref);

      const resumeDocRef = doc(firestore, "resumes", resumeId);
      await updateDoc(resumeDocRef, { previewUrl: downloadURL, html });
    }
  };

  // Debounced save logic
  const debouncedSave = _.debounce(async () => {
    console.log("Saving to Firebase...");
    const { blob, html } = await generatePreview();
    if (blob && html) {
      await saveToFirebase(blob, html);
      console.log("Saved successfully.");
    }
  }, 500); // Add a slight debounce delay if needed

  // Trigger save when dependencies change
  useEffect(() => {
    debouncedSave();
    return () => {
      debouncedSave.cancel();
    };
  }, [toolbarProps, watchedFields, template]);

  return null;
};

export default useSaveResumePreview;
