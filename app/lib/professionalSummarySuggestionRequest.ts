const sendRequest = async (payload) => {
  try {
    const response = await fetch('/api/ai-suggestions/professional-summary', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Check if the response status indicates success
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Server error:", errorData);
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Response Data:", data);
    return data;
  } catch (error) {
    console.error("Error generating experience:", error);
    throw error;
  }
};

export default sendRequest;
