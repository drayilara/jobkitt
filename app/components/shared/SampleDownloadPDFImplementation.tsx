import { useState } from 'react';
import ReactDOMServer from 'react-dom/server';

const DownloadPDFResumeButton = ({ resume }) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      // Generate HTML content from the Resume component
      const htmlContent = ReactDOMServer.renderToString(resume);

      // Inject the Tailwind CSS
      const fullHtmlContent = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script src="https://cdn.tailwindcss.com"></script>
            <script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>
           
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
    <button onClick={handleDownload} disabled={loading}>
      {loading ? 'Generating PDF...' : 'Download PDF'}
    </button>
  );
};


export default DownloadPDFResumeButton
