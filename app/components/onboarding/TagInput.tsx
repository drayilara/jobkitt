import React, { useState } from "react";

interface TagInputProps {
  skills: string[];
  setSkills: React.Dispatch<React.SetStateAction<string[]>>;
}

const TagInput: React.FC<TagInputProps> = ({ skills, setSkills }) => {
  const [inputValue, setInputValue] = useState<string>("");


  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && inputValue.trim() !== '') {
      if (skills.length < 5) {
        setSkills([...skills, inputValue.trim()]);
        setInputValue('');
      } else {
        /* change this to a toast */
        alert('You can only add up to 5 skills.');
      }
      event.preventDefault();
    }
  };

  const handleRemoveTag = (indexToRemove: number) => {
    setSkills(skills.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="flex flex-col items-start gap-[8px] w-full">
      <label htmlFor="skills" className="text-[#11092D] text-[12px] font-[500]">
        Skills (5 max)
      </label>

        <div className="flex gap-1 flex-wrap">
       {skills.map((skill, index) => (
          <div
            key={index}
            className={`flex gap-1 bg-jkitt-neutral-50 px-[8px] rounded-[6px] bg-jkitt-dark-50`}
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => handleRemoveTag(index)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              &times;
            </button>
          </div>
        ))}
        </div>
        <input
          id="skills"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Python"
          className={`flex gap-1 justify-start items-center flex-wrap py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]`}
        />
    </div>
  );
};

export default TagInput;
