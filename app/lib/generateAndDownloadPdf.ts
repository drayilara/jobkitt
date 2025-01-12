import { ref, getDownloadURL } from "firebase/storage";
import { storage } from "@/firebase";
import { deleteResumeTmp } from "./db";

async function generateAndDownloadPdf(htmlContent, fileName = "resume.pdf") {
  const here = "/api/converters/html-to-pdf";
  const remote =
    "https://us-central1-jobkitt-f2af4.cloudfunctions.net/api/generate-pdf";
  try {
    const response = await fetch(remote, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ htmlContent }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate PDF");
    }

    const { filePath } = await response.json();

    // Get the download URL using Firebase Storage SDK
    const fileRef = ref(storage, filePath);
    const downloadUrl = await getDownloadURL(fileRef);

    const pdfResponse = await fetch(downloadUrl);

    if (!pdfResponse.ok) {
      throw new Error("Failed to download PDF");
    }

    const blob = await pdfResponse.blob();

    // Step 4: Trigger the download
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    /* clean up tmp folder */
    await deleteResumeTmp();
  } catch (error) {
    console.error("Error converting HTML to PDF:", error);
    throw error;
  }
}

export default generateAndDownloadPdf;
