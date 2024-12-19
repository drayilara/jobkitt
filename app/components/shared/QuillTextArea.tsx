import React, { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css"; // Import Quill's Snow theme
import { useIsClient } from "@/app/context/IsClientContext";
import AISuggestionFlow from "../resume-builder/studio/form-section/AISuggestionFlow";
import useIsMobile from "@/app/hooks/useIsMobile";

const QuillTextArea = ({
  placeholder = "Type here...",
  onContentChange,
  name,
  label,
  aiButton = true,
  setOpenModal = null,
  experienceArrCheck = false,
  openModal = null,
  description = null,
  AiSuggestions = [],
  userText = null,
  editContent = [],
  selectMultiple = true,
}) => {
  const isClient = useIsClient(); // Use the isClient context
  const editorRef = useRef(null); // Reference to the DOM container for the editor
  const quillInstance = useRef(null); // Reference to the Quill instance

  const isMobile = useIsMobile();

  const stripHTMLTags = (html) => {
    return html.replace(/<\/?[^>]+(>|$)/g, ""); // Remove all HTML tags
  };

  useEffect(() => {
    if (isClient && !quillInstance.current && editorRef.current) {
      // Initialize Quill only if it hasn’t been initialized yet
      quillInstance.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: placeholder,
        modules: {
          toolbar: [
            ["bold", "underline", "italic"], // Formatting group
            [
              { align: "" },
              { align: "center" },
              { align: "right" },
              { align: "justify" },
            ], // Alignment options
            [{ list: "ordered" }, { list: "bullet" }], // Lists group
            ["link"], // Link insertion
          ],
        },
      });

      // Attach the "text-change" event listener
      quillInstance.current.on("text-change", () => {
        if (onContentChange) {
          onContentChange(quillInstance.current.root.innerHTML);
        }
      });

      // Add class to .ql-editor
      const editorElement = editorRef.current.querySelector(".ql-editor");
      editorElement?.classList.add("sidebar_scrollbar");
    }
  }, [isClient, onContentChange, placeholder]); // Dependencies ensure this runs only once

  // Function to set the content of the editor
  // Function to set the content of the editor
  const setContent = (achievements) => {
    if (isClient && quillInstance.current) {
      const content = achievements.map((ach) => ach.text).join("\n\n"); // Join achievements with line breaks
      quillInstance.current.setContents([{ insert: content }]); // Replace the editor content
    }
  };

  useEffect(() => {
    // Update Quill content when editContent changes
    if (isClient && quillInstance.current && Array.isArray(editContent)) {
      const content = editContent.map((ach) => stripHTMLTags(ach.text)).join("\n\n"); // Remove HTML tags and join with line breaks
      quillInstance.current.setContents([{ insert: content }]); // Set content in the editor
    }
  }, [editContent, isClient]);

  if (!isClient) {
    // Render nothing or a fallback if not on the client
    return null;
  }

  return (
    <div>
      <div className={` flex justify-between items-center mb-3`}>
        <label
          htmlFor={name}
          className={`text-[#11092D] text-[12px]  font-semibold  `}
        >
          {label}
        </label>
        {aiButton && (
          <AISuggestionFlow
            setOpenModal={setOpenModal}
            openModal={openModal}
            AiSuggestions={AiSuggestions}
            experienceArrCheck={experienceArrCheck}
            userText={userText}
            setContent={onContentChange}
            setEditorContent={setContent}
            selectMultiple={selectMultiple}
          />
        )}
      </div>

      <span
        className={` font-medium text-jkitt-dark-300 leading-[150%] flex ${
          isMobile || openModal ? "text-[10px] mb-2" : "opacity-0 text-[0px]"
        }`}
      >
        {description}
      </span>

      <div
        ref={editorRef}
        style={{
          height: "107px",
          backgroundColor: "#F9FAFB",
          borderBottomLeftRadius: "12px",
          borderBottomRightRadius: "12px",
          border: "none",
          fontSize: "12px",
          color: "#928E9E",
        }}
      />

      {/* Editor container */}
    </div>
  );
};

export default QuillTextArea;
