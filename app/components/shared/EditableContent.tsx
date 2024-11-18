import React, { useState, useEffect, useRef } from "react";

const EditableComponent = ({ placeholder }) => {
  const [content, setContent] = useState("");
  const contentRef = useRef(null);

  const handleInput = (e) => {
    setContent(e.target.innerText);
  };

  useEffect(() => {
    if (content === "") {
      contentRef.current.innerText = placeholder;
    }
  }, [content, placeholder]);

  const handleFocus = (e) => {
    if (e.target.innerText === placeholder) {
      e.target.innerText = "";
    }
  };

  const handleBlur = (e) => {
    if (content.trim() === "") {
      e.target.innerText = placeholder;
    }
  };

  return (
    <div
      ref={contentRef}
      className="content-editable"
      contentEditable
      suppressContentEditableWarning
      onInput={handleInput}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={{ border: "none", outline: "none" }}
    >
      {placeholder}
    </div>
  );
};

export default EditableComponent;
