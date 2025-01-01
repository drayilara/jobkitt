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

      const htmlContent = resumeElement.outerHTML;
      console.log(htmlContent,"htmlContent")
      // Inject the Tailwind CSS
      const fullHtmlContent = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Allura&family=Dancing+Script:wght@400..700&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Lora:ital,wght@0,400..700;1,400..700&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Pacifico&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Quicksand:wght@300..700&family=Raleway:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap" rel="stylesheet">                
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
