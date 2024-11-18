import React from "react";

const SocialMediaURL = ({ platform, url, placeholder, onChange, icon }) => {
  return (
    <div>
      <label
        htmlFor={`${platform}-url`}
        className="block text-sm font-medium text-gray-700 mb-[8px]"
      >{`${platform} URL`}</label>
      <div className="flex items-center justif-between px-[12px] py-[8px] bg-jkitt-neutral-200 rounded-[12px] w-full">
        <input
          type="text"
          id={`${platform}-url`}
          value={url}
          onChange={(e) => onChange(platform, e.target.value)}
          placeholder={placeholder}
          className="flex-1 block w-full border-none focus:outline-none focus:ring-0 bg-jkitt-neutral-200 placeholder:text-jkitt-dark-200 placeholder:font-[500] placeholder:text-[12px] w-full"
        />
        <span>
          {icon}
        </span>
      </div>
    </div>
  );
};

export default SocialMediaURL;
