import { useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import Button from "@/app/components/shared/Button"
import toast from 'react-hot-toast';

const DownloadPDFResumeButton = ({ resume = "" }) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {

      const resumeElement = document.getElementById("resume-container");
      if (!resumeElement) {
        throw new Error("Resume container not found");
      }

      const htmlContent = resumeElement.innerHTML;
      // Inject the Tailwind CSS
      const fullHtmlContent = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script src="https://cdn.tailwindcss.com"></script>
          </head>
          <body>
            ${htmlContent}
          </body>
        </html>
      `;

      // Send the complete HTML to the Puppeteer backend
      const response = await fetch('/api/converters/html-to-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ htmlContent: fullHtmlContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      // Handle the PDF download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'resume-format-test.pdf');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      console.error('Error downloading PDF:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button colorScheme="primary" onClick={handleDownload} disabled={loading} loading={loading}>
      {loading ? 'Generating PDF...' : 'Download PDF'}
    </Button>
  );
};


export default DownloadPDFResumeButton
