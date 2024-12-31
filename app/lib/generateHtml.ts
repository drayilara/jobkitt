function generateHtml(containerId = "resume-container") {
  const resumeElement = document.getElementById(containerId);
  if (!resumeElement) {
    throw new Error(`Element with ID "${containerId}" not found`);
  }

  const htmlContent = resumeElement.innerHTML;

  // Generate the full HTML content with Tailwind CSS included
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

  return fullHtmlContent;
}

export default generateHtml