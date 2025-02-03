function generateHtml(containerId = "resume-container") {
  const resumeElement = document.getElementById(containerId);
  if (!resumeElement) {
    console.log(`Element with ID "${containerId}" not found`);
    return null;
  }

  const htmlContent = resumeElement.outerHTML;
  // Get the height of the resume element in pixels

  // Get the height of the resume element in pixels and convert to mm
  const contentHeightPx = resumeElement.offsetHeight;
  const contentHeightMm = pxToMm(contentHeightPx);

  // Calculate the number of A4 pages needed
  const A4HeightMm = 297;
  const totalPages = Math.ceil(contentHeightMm / A4HeightMm);

  // Clone the original content and break into pages
  const clonedContent = resumeElement.cloneNode(true);
  const sections = Array.from(clonedContent.children);
  const footerHeightPx = 48; // Footer height in pixels
  const footerHeightMm = pxToMm(footerHeightPx); // Convert footer height to mm
  const headerHeightPx = 50; // Header height in pixels (adjust as needed)
  const headerHeightMm = pxToMm(headerHeightPx); // Convert header height to mm

  let paginatedHtml = ""; // To store all pages
  let pageContent = []; // Content of the current page
  let currentHeightMm = 0; // Track the current page's content height

  // Function to convert pixels to millimeters
  function pxToMm(px) {
    const dpi = 96; // Standard screen DPI
    const inches = px / dpi;
    const mm = inches * 25.4; // Convert inches to millimeters
    return mm;
  }

  // Iterate through each section
  for (const section of sections) {
    const sectionHeightPx = section.offsetHeight;
    const sectionHeightMm = pxToMm(sectionHeightPx);

    // Check if adding this section exceeds the available space on the current page
    // Account for header and footer heights
    if (
      currentHeightMm + sectionHeightMm + headerHeightMm + footerHeightMm >
      A4HeightMm
    ) {
      // Close the current page and add header and footer
      paginatedHtml += `
        <div style="position: relative; width: 210mm; height: ${A4HeightMm}mm; box-sizing: border-box;">
          <!-- Header -->
          <div style="position: absolute; top: 0; height: ${headerHeightMm}mm; width: 100%; background-color: lightgray; text-align: center;">
            Header Content (e.g., Page Title)
          </div>
          <!-- Page Content -->
          <div style="position: absolute; top: ${headerHeightMm}mm; width: 100%;">
            ${pageContent.join("")}
          </div>
          <!-- Footer -->
          <div style="position: absolute; bottom: 0; height: ${footerHeightMm}mm; width: 100%; background-color: gray; text-align: center;">
            Footer Content (e.g., Page Number)
          </div>
        </div>`;

      // Reset for the next page
      currentHeightMm = 0;
      pageContent = [];
    }

    // Add the section to the current page
    pageContent.push(section.outerHTML);
    currentHeightMm += sectionHeightMm;
  }

  // Handle the final page
  if (pageContent.length > 0) {
    paginatedHtml += `
      <div style="position: relative; width: 210mm; height: ${A4HeightMm}mm; box-sizing: border-box;">
        <!-- Header -->
        <div style=" height: ${headerHeightMm}mm; width: 100%; background-color: lightgray; text-align: center;">
          Header Content (e.g., Page Title)
        </div>
        <!-- Page Content -->
        <div style=" width: 100%;">
          ${pageContent.join("")}
        </div>
        <!-- Footer -->
        <div style=" height: ${footerHeightMm}mm; width: 100%; background-color: gray; text-align: center;">
          Footer Content (e.g., Page Number)
        </div>
      </div>`;
  }

  // Inject the Tailwind CSS
  const fullHtmlContent = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Lora:ital,wght@0,400..700;1,400..700&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Quicksand:wght@300..700&family=Raleway:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap" rel="stylesheet">
            <link href="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css" rel="stylesheet" />             
         <style>
            .ql-editor ol {
             padding-left: 8px !important;
             }
    
            .template-quill.ql-editor {
              padding: 0 !important;
              overflow-y: visible;
            }
             .template-quill.ql-editor span {
              color: inherit !important;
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
    
            
         </style>
    
            <script src="https://cdn.tailwindcss.com"></script>
          </head>
          <body>
             ${paginatedHtml}
          </body>
        </html>
      `;

  return fullHtmlContent;
}

export default generateHtml;
