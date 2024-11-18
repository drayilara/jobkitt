import React, { useState } from 'react';

function TextFileReader() {
  const [fileContent, setFileContent] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        /* @ts-ignore */
        setFileContent(e.target.result);
        setError('');
      };
      reader.onerror = () => {
        setError('An error occurred while reading the file.');
        setFileContent('');
      };
      reader.readAsText(file);
    } else {
      setError('Please select a valid text (.txt) file.');
      setFileContent('');
    }
  };

  return (
    <div>
      <h1>Upload and Read a Text File</h1>
      <input type="file" accept=".txt" onChange={handleFileChange} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {fileContent && (
        <div>
          <h3>Extracted Text:</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{fileContent}</pre>
        </div>
      )}
    </div>
  );
}

export default TextFileReader;
