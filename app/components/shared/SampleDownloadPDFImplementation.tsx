import { useState } from 'react';
import ReactDOMServer from 'react-dom/server';

const sampleResumeData = {
  name: 'John Doe',
  summary: 'A highly motivated software engineer with 5 years of experience in full-stack development.',
  experience: [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      dates: 'Jan 2021 - Present',
      description: 'Lead a team of developers in building scalable web applications using modern technologies such as React, Node.js, and GraphQL.',
    },
    {
      title: 'Software Engineer',
      company: 'Web Innovators Ltd.',
      dates: 'Jun 2018 - Dec 2020',
      description: 'Developed and maintained various web applications, collaborated with cross-functional teams to define and design new features.',
    },
    {
      title: 'Junior Developer',
      company: 'Startup Hub',
      dates: 'Jan 2017 - May 2018',
      description: 'Worked on multiple projects involving front-end and back-end development, gaining experience in JavaScript, HTML, and CSS.',
    },
  ],
};

const DownloadPDFResumeButton = ({ resumeData }) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      // Generate HTML content from the Resume component
      const htmlContent = ReactDOMServer.renderToString(<Resume data={sampleResumeData} />);

      console.log("html content: ", htmlContent)

      const response = await fetch('/api/converters/html-to-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ htmlContent }),
      });

      console.log("API respones: ", response)

      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'resume.pdf');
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

export default DownloadPDFResumeButton;


