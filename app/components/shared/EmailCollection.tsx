import React from "react";
import ScrollableTagInput from "./ScrollableTagInput"; 
import Switch from "./Switch"


const EmailCollection = ({
  isToggled,
  setIsToggled,
  emails,
  setEmails,
  title,
  subtitle,
  smallText
}) => {
  return (
    <div>
        <h2 className="font-[600] text-[16px] mb-[32px] text-jkitt-dark-500">{title}</h2>
      <div className="flex items-center justify-between">
        <p
          className="text-[14px] font-[500] text-jkitt-dark-200"
        >
          {subtitle}
        </p>
        <Switch enabled={isToggled} setEnabled={setIsToggled}/> 
      </div>
      {isToggled && (
        <div className="mt-2">
          <ScrollableTagInput
            tags={emails}
            setTags={setEmails}
            placeholder="Add email"
            label=""
            />
          <small className="text-[12px] font-[500] text-jkitt-dark-200 mt-2">{smallText}</small>
        </div>
      )}
    </div>
  );
};

export default EmailCollection;
