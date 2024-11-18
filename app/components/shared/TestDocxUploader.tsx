/* This is a good starting point for utilities to handle docx upload. */
"use client";

import { useState } from "react";

const TestDocxUploader = () => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/docx-parser", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (response.ok) {
        setText(result.text);
        setError("");
      } else {
        setError(result.error || "An error occurred");
      }
    } catch (err) {
      setError("An error occurred while uploading the file");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".docx" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {text && (
        <div>
          <h3>Extracted Text:</h3>
          <pre>{text}</pre>
        </div>
      )}
    </div>
  );
};

export default TestDocxUploader;
