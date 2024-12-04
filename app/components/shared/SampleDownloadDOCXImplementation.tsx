

import React from 'react';
import ReactDOMServer from 'react-dom/server';

const DownloadDOCXResumeButton = ({resume}) => {
  const handleDownload = async () => {
    const htmlContent = ReactDOMServer.renderToString(resume);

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


    try {
      const response = await fetch('/api/converters/html-to-docx', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ htmlContent: fullHtmlContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate DOCX file');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume-new2.docx';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error('Error downloading DOCX file:', error);
    }
  };

  return (
    <button onClick={handleDownload} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
      Download as DOCX
    </button>
  );
};

const Resume = ({ data }) => {
  return (
    <div className="p-8 bg-white text-gray-900">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">{data.name}</h1>
      <p className="text-lg mb-2 text-gray-700">{data.summary}</p>
      <div className="mt-4">
        <h2 className="text-2xl font-semibold mb-2 text-purple-700">
          Experience
        </h2>
        {data.experience.map((job, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-xl font-bold text-green-600">{job.title}</h3>
            <p className="text-md italic text-gray-500">{job.company}</p>
            <p className="text-md text-gray-800">{job.dates}</p>
            <p className="text-md text-gray-700">{job.description}</p>
            <a
              href="https://example.com"
              className="text-blue-500 underline mt-2 block"
            >
              Learn more about this role
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};


export default DownloadDOCXResumeButton;