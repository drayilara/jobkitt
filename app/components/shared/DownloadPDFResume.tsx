import { useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import Button from "@/app/components/shared/Button"
import toast from 'react-hot-toast';
import useIsMobile from '@/app/hooks/useIsMobile';
import { FaFileDownload } from 'react-icons/fa';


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
    // Get the height of the resume element in pixels
    const contentHeightPx = resumeElement.offsetHeight;

    // Convert pixels to millimeters (assuming 96 DPI)
    const pxToMm = (px) => px * 25.4 / 96;
    const contentHeightMm = pxToMm(contentHeightPx);

    // Calculate the required height based on A4 page height (297mm)
    const A4HeightMm = 297;
    const totalPages = Math.ceil(contentHeightMm / A4HeightMm);
    const totalHeightMm = totalPages * A4HeightMm;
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
            <link href="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css" rel="stylesheet" />             
         <style>
            .ql-editor ol {
             padding-left: 8px !important;
             }
    
            .template-quill.ql-editor {
              padding: 0 !important;
              overflow-y: visible;
            }

            .border-wavy {
                position: relative;
                border-bottom: none;
             }

          .border-wavy::after {
            content: "";
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 100%;
            height: 8px; /* Adjust height of wave */
            background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 10'%3E%3Cpath d='M0 5 Q 3.75 0, 7.5 5 T 15 5 T 22.5 5 T 30 5' stroke='%23dfdf82' fill='none' stroke-width='2'/%3E%3C/svg%3E")
              repeat-x;
            background-size: auto 100%; /* Maintain proper wave height */
          }

           #resume-container {
              height: ${totalHeightMm}mm !important;
            }
           #resume-container>div {
              height: ${totalHeightMm}mm !important;
            }
            
         </style>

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
const mobile=useIsMobile()
  return (
    <Button colorScheme={mobile ?'mobile-light' : 'primary'} iconPath={mobile ? <FaFileDownload />:''} onClick={handleDownload} disabled={loading} loading={loading}  paddingY={mobile ? 'py-[4px] rounded-[8px] text-[12px]':'py-[8px]'} font={mobile ? 'text-[12px]':'text-[14px]'}>
      {loading ? 'Generating PDF...' : 'Download PDF'}
    </Button>
  );
};


export default DownloadPDFResumeButton
