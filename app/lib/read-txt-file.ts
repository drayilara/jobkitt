const readTextFile = async (file) => {
  const reader = new FileReader();

  // Use an async function to wrap event handling
  const result = await new Promise((resolve, reject) => {
    reader.onload = (event) => {
      resolve(event.target.result);
    };
    reader.onerror = () => {
      console.error("Error reading file");
      reject(null);
    };
    reader.readAsText(file);
  });

  return result;
};

export default readTextFile