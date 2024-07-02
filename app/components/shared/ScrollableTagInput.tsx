import React, { useState, useRef, useEffect } from "react";

interface TagInputProps {
  tags: string[];
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
  placeholder?: string;
  label?: string;
}

const ScrollableTagInput: React.FC<TagInputProps> = ({
  tags,
  setTags,
  placeholder = "Add a tag",
  label = "Tags",
}) => {
  const [inputValue, setInputValue] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
      event.preventDefault();
    }
  };

  const handleRemoveTag = (indexToRemove: number) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  // Auto-focus input when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="flex flex-col items-start gap-[8px] w-full">
      <label htmlFor="tags" className="text-[#11092D] text-[12px] font-[500]">
        {label}
      </label>
      <div className="flex items-center w-full max-w-full overflow-x-auto bg-jkitt-neutral-200 rounded-[12px] py-[8px] px-[12px]">
        <div className="flex gap-1">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-jkitt-neutral-50 px-[8px] rounded-[6px]"
            >
              <span className="text-jkitt-dark-500 text-[12px] font-[500] px-[8px] py-[4px]">
                {tag}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveTag(index)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                &times;
              </button>
            </div>
          ))}
          <input
            id="tags"
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-grow py-[8px] px-[12px] border-none bg-[#F9FAFB] text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px] outline-none focus:ring-0"
            style={{ minWidth: "200%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default ScrollableTagInput;
