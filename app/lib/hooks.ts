/**
 * Hook to get the current path using the browser's location object.
 * This will return a clean path without query parameters.
 *
 * @returns {string} The current path (e.g., "/resume-builder/studio/123").
 */
export const useCurrentPath = () => {
  if (typeof window === "undefined") return ""; // Handle SSR case
  const pathWithoutQuery = window.location.pathname; // Get the current path
  return pathWithoutQuery;
};
