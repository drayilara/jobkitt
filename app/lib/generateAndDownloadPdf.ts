async function generateAndDownloadPdf(htmlContent, fileName = 'document.pdf') {
  try {
    const response = await fetch('/api/converters/html-to-pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ htmlContent }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate PDF');
    }

    // Handle the PDF download
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link); // Clean up
  } catch (error) {
    console.error('Error converting HTML to PDF:', error);
    throw error;
  }
}

export default generateAndDownloadPdf;