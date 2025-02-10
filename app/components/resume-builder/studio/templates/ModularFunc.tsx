import useIsMobile from "@/app/hooks/useIsMobile";
import { FaArrowDownLong, FaArrowUpLong } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";

export const renderIfNotEmpty = (data: string | any[], Component: any) => {
  return data && data.length > 0 ? Component : null;
};

export const renderSection = (
  formData: Record<string, any>,
  Component: JSX.Element
) => {
  // Specific fields you want to check
  const fieldsToCheck = [
    formData.experience,
    formData.education,
    formData.references,
    formData.courses,
    formData.projects,
    formData.skills,
  ];

  // Function to check if a value has non-empty fields (including nested)
  const hasNonEmptyField = (value: any): boolean => {
    if (Array.isArray(value)) {
      // If it's an array, check if any item is non-empty
      return value.some((item) => hasNonEmptyField(item));
    } else if (typeof value === "object" && value !== null) {
      // If it's an object, recursively check its fields
      return Object.values(value).some(hasNonEmptyField);
    }
    // For primitives, check if it's truthy or has length
    return Boolean(value) || (typeof value === "string" && value.length > 0);
  };

  // Check if any field in fieldsToCheck has non-empty values
  const hasFieldsWithData = fieldsToCheck.some((field) =>
    hasNonEmptyField(field)
  );

  // Return the component if any field has data, otherwise return null
  return hasFieldsWithData ? Component : null;
};

export const renderHeading = (
  data: Record<string, any>,
  Component: JSX.Element
) => {
  if (!data || typeof data !== "object") {
    return null;
  }

  const hasNonEmptyField = (obj: Record<string, any>) =>
    Object.values(obj).some((value) => {
      if (Array.isArray(value)) {
        // Check if any item in the array has non-empty fields
        return value.some(
          (item) =>
            typeof item === "object" && item !== null
              ? hasNonEmptyField(item) // Recursively check nested objects in arrays
              : Boolean(item) // Check primitive values
        );
      } else if (typeof value === "object" && value !== null) {
        // Recursively check nested objects
        return hasNonEmptyField(value);
      }
      // For primitive values, check if they are truthy or have length
      return value?.length > 0 || Boolean(value);
    });

  return hasNonEmptyField(data) ? Component : null;
};

export const renderText = (text, placeholder) => text || placeholder;

export const scalingFactors = {
  heading: 2.3,
  subheading: 1,
  bodyText: 1.0,
  smallText: 0.86,
  links: 0.86,
  sectionTitle: 1.14,
  bulletPoints: 0.86,
  quote: 1.2,
  caption: 0.8,
  footer: 0.7,
  dateText: 0.9,
  skillLevel: 0.95,
  contactTitle: 1.0,
  contactValue: 0.72,
};

export const calculateFontSize = (baseFontSize, type) => {
  return `${baseFontSize * scalingFactors[type]}px`;
};

export const combineAchievements = (achievements) => {
  if (!achievements || !Array.isArray(achievements)) {
    return {
      text: "",
      html: "",
    };
  }

  // Combine text fields with a newline separator, ignoring empty strings
  const combinedText = achievements
    .map((item) => item.text.trim())
    .filter((text) => text !== "") // Ignore empty text
    .join("\n"); // Join with newline instead of space

  // Combine HTML fields and conditionally wrap in <p> if not an empty string or <li>
  const combinedHtml = achievements
    .map((item) => {
      const html = item.html.trim();
      if (!html) {
        return ""; // Skip empty strings
      }

      // Check for <li><span> with no text content, re-add <br> in this case
      if (/^<li[^>]*><span[^>]*><\/span>$/i.test(html)) {
        return html.replace("</span>", "</span><br>"); // Add back the <br> before closing the <li>
      }

      // Wrap <li> items without modification, or wrap others in <p>
      return /<li[^>]*>|<\/li>/i.test(html) ? html : `<p>${html}</p>`;
    })
    .filter((html) => html !== "") // Filter out empty results
    .join("");

  // Wrap in <ol> if <li> tags exist in the final combinedHtml
  const wrappedHtml = /<li[^>]*>/i.test(combinedHtml)
    ? `<ol>${combinedHtml}</ol>`
    : combinedHtml;

  return {
    text: combinedText,
    html: wrappedHtml,
  };
};

export const addAttributeToSummary = (summaryHtml, attributes) => {
  if (!summaryHtml || typeof summaryHtml !== "string") {
    return "";
  }
  const regex = /<(p|ol)([^>]*)>/gi; // Match both <p> and <ol> tags
  return summaryHtml.replace(regex, `<$1$2 ${attributes}>`);
};

export const MoveButton = ({
  index,
  config,
  setValue,
  fieldArrayName,
  fieldArray,
  direction,
  additionalStyles = "",
  additionalUpStyles = "",
}) => {
  const moveItem = () => {
    const newfieldArray = [...fieldArray];

    // Calculate the new position
    const newIndex = direction === "up" ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= newfieldArray.length) return;

    // Swap positions
    [newfieldArray[index], newfieldArray[newIndex]] = [
      newfieldArray[newIndex],
      newfieldArray[index],
    ];

    // Set the updated array in the form
    setValue(fieldArrayName, newfieldArray);
  };
  const mobile = useIsMobile();
  return (
    <>
      {direction === "up" && (
        <button
          onClick={moveItem}
          className={`hidden  font-bold justify-center items-center  ${config} absolute p-1 bg-black/[0.08] backdrop-blur-md rounded-sm left-[-34px] ${additionalUpStyles} ${
            index === 0 ? "" : "move-btn"
          }`}
          disabled={index === 0}
          style={{fontSize: '10px'}}
        >
                <Tooltip id="tailorModetip" />
          <span data-tooltip-id="tailorModetip" data-tooltip-content={mobile?"":"Move Up"}><FaArrowUpLong /></span>
        </button>
      )}
      {direction === "down" && (
        <button
          onClick={moveItem}
          disabled={index === fieldArray.length - 1}
          className={`hidden   justify-center items-center p-1 bg-black/[0.08] backdrop-blur-sm rounded-sm  ${config} absolute  right-[-34px] ${additionalStyles} ${
            index === fieldArray.length - 1 ? "" : "move-btn"
          }`}
          style={{fontSize: '10px'}}
        >
           <Tooltip id="tailorModetip" />
           <span data-tooltip-id="tailorModetip" data-tooltip-content={mobile?"":"Move Down"}><FaArrowDownLong /></span>
        </button>
      )}
    </>
  );
};
