const parseDate = (date) => {
  if (!date || date.trim() === "") return { year: -2, month: -2 }; // Empty dates go to the bottom
  if (date.toLowerCase().includes("present")) return { year: 9999, month: 12 }; // "Present" goes to the top

  // Remove extra spaces and standardize format
  date = date.replace(/\s+/g, " ").trim(); // Remove extra spaces

  const parts = date.split(" "); // Example: "June 2023" or just "2025"
  const monthNames = [
    "january", "february", "march", "april", "may", "june", "july",
    "august", "september", "october", "november", "december"
  ];

  let year = 0, month = 0;

  if (parts.length === 2) {
    month = monthNames.indexOf(parts[0].toLowerCase()) + 1 || 0;
    year = parseInt(parts[1].trim(), 10) || 0;
  } else if (parts.length === 1) {
    year = parseInt(parts[0].trim(), 10) || 0;
    month = 0; // Default to January if only the year is provided
  }

  return { year, month };
};


// 🔹 Updated Sorting Function
export const sortByDate = (data, primaryDateField, fallbackDateField = null) => {
  return [...data].sort((a, b) => {
    const dateA = parseDate(a[primaryDateField] || (fallbackDateField ? a[fallbackDateField] : ""));
    const dateB = parseDate(b[primaryDateField] || (fallbackDateField ? b[fallbackDateField] : ""));
    // Sort "Present" first
    if (dateA.year === 9999) return -1; 
    if (dateB.year === 9999) return 1;

    // Sort by year (descending)
    if (dateB.year !== dateA.year) return dateB.year - dateA.year;

    // If same year, sort by month (descending)
    return dateB.month - dateA.month;
  });
};

