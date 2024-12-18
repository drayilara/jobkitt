const parseResumeRequest = async (resumeText, autoImproveResume) => {
  const response = await fetch("/api/resume-builder/openai-parser", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ resumeText, autoImproveResume }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};


export default parseResumeRequest;