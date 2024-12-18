const docxToTextRequest = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/docx-parser", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();
  return result.text;
};



export default docxToTextRequest