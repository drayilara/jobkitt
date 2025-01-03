import { useEffect, useState, useCallback } from "react";
import html2canvas from "html2canvas";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { firestore, storage } from "@/firebase";
import generateHtml from "@/app/lib/generateHtml";
import _ from "lodash";
import { useWatch } from "react-hook-form";

const useSaveResumePreview = (resumeId, toolbarProps, control, template) => {
  const [cachedPreview, setCachedPreview] = useState(null);
  const [cachedHtml, setCachedHtml] = useState(null);
  const watchedFields = useWatch({ control }); // Watches the entire form

  const generateAndCachePreview = useCallback(async () => {
    const resumeElement = document.getElementById("resume-container");
    if (resumeElement) {
      const canvas = await html2canvas(resumeElement);
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      const html = generateHtml();

      setCachedPreview(blob);
      setCachedHtml(html);
    }
  }, []);

  const saveToFirebase = useCallback(
    async (preview, html) => {
      if (preview && html) {
        const storageRef = ref(storage, `resume-previews/${resumeId}/preview.png`);
        const snapshot = await uploadBytes(storageRef, preview);
        const downloadURL = await getDownloadURL(snapshot.ref);

        const resumeDocRef = doc(firestore, "resumes", resumeId);
        await updateDoc(resumeDocRef, { previewUrl: downloadURL, html });
      }
    },
    [resumeId]
  );

  const debouncedGenerateAndSave = useCallback(
    _.debounce(async () => {
      console.log("saving...")
      await generateAndCachePreview();
      await saveToFirebase(cachedPreview, cachedHtml);
      console.log("saved...")
    }, 5000), // Debounce by 5 seconds
    [cachedPreview, cachedHtml]
  );

  useEffect(() => {
    debouncedGenerateAndSave();
    return () => {
      debouncedGenerateAndSave.cancel();
    };
  }, [toolbarProps, watchedFields, template]);

  return null;
};

export default useSaveResumePreview;
