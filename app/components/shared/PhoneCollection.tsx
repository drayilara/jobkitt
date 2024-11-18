import React from "react";
import Switch from "./Switch"


const PhoneCollection = ({
  isToggled,
  setIsToggled,
  phone,
  handleChange,
  title,
  subtitle,
  placeholder,
  inputWidth
}) => {
  return (
    <div>
        <h2 className="font-[600] text-[16px] mb-[32px] text-jkitt-dark-500">{title}</h2>
      <div className="flex items-center justify-between mb-[16px]">
        <p
          className="text-[14px] font-[500] text-jkitt-dark-200"
        >
          {subtitle}
        </p>
        <Switch enabled={isToggled} setEnabled={setIsToggled}/> 
      </div>
      {isToggled && (
        <input
          placeholder={placeholder}
          type="text"
          value={phone}
          onChange={handleChange}
          className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-[${inputWidth}] text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]`}
        />
      )}
    </div>
  );
};

export default PhoneCollection;
