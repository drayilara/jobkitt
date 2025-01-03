import { useEffect } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { firestore } from "@/firebase";
import toast from "react-hot-toast";
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf"

const useHandleStripeRedirect = () => {
  useEffect(() => {
    const handleStripeRedirect = async () => {
      console.log("running redirect....")
      const params = new URLSearchParams(window.location.search);
      const sessionId = params.get("session_id");
      const cancel = params.get("cancel");

      console.log({sessionId, cancel, params})
      console.log("resumeId: ", localStorage.getItem("downloadThisResume"))

      if (cancel) {
        toast("Payment was canceled. No resource will be downloaded.");
        localStorage.removeItem("downloadThisResume");
        return;
      }

      if (!sessionId) return; // No session ID, nothing to process

      const resumeId = localStorage.getItem("downloadThisResume");
      if (!resumeId) return;

      try {
        const resumeRef = doc(firestore, "resumes", resumeId);
        const resumeSnapshot = await getDoc(resumeRef);

        if (!resumeSnapshot.exists()) {
          console.error("Resume not found in the database.");
          toast("Resume not found. Please try again.");
          localStorage.removeItem("downloadThisResume");
          return;
        }

        const resumeData = resumeSnapshot.data();

        if (resumeData.pendingDownload) {
          await generateAndDownloadPdf(resumeData.html, `resume.pdf`);

          // Reset the pendingDownload flag in the database
          await updateDoc(resumeRef, { pendingDownload: false });

          // Clear the local storage
          localStorage.removeItem("downloadThisResume");

          toast("Your resume has been downloaded successfully.");
        }
      } catch (error) {
        console.error("Error handling resume download:", error);
        toast("Failed to download the resume. Please try again.");
      }
    };

    handleStripeRedirect();
  }, []);
};


export default useHandleStripeRedirect;
