"use client";

import React from "react";
import Button from "./Button";
import TailorResumeToggle from "./TailorResumeToggle";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import { FaEllipsisV, FaPen, FaFileDownload } from "react-icons/fa"; // Example icons: Please change the icons to the one that we actually have in the design
import DocxIcon from "@/app/components/icons/DocxIcon";

const dropdownOptions = [
  {
    label: "Download as Docx",
    icon: DocxIcon,
    onClick: () => alert("Downloading as Doc"),
    styles: "text-gray-600 hover:text-gray-800 text-sm",
  },
];

const TabDownloadTailorToolbar = ({
  setStudioDisplay,
  studioDisplay,
  setShowPreview,
}) => {
  return (
    <div className="space-y-[16px]" style={{ marginBottom: "auto" }}>
      <div className="flex items-center justify-center gap-[8px] bg-jkitt-neutral-50 w-full flex-wrap">
        {/* Edit Button */}
        <Button
          colorScheme={studioDisplay === "formSection" ? "primary" : "light"}
          iconPath={<FaPen />}
          onClick={() => {
            setShowPreview(false);
            setStudioDisplay("formSection");
          }}
        >
          Edit
        </Button>

        {/* Templates Button */}
        <Button
          colorScheme={
            studioDisplay === "templateSection" ? "primary" : "light"
          }
          iconPath={<FaPen />}
          onClick={() => setStudioDisplay("templateSection")}
        >
          Templates
        </Button>

        {/* Download Button */}
        <Button colorScheme="light" iconPath={<FaFileDownload />}>
          Download PDF
        </Button>

        <OptionsDropdown
          trigger={
            <Button
              colorScheme="light"
              iconPath={<EllipseIcon />}
              children={""}
            />
          }
          options={dropdownOptions}
          highlightTrigger={false}
        />
      </div>

      <TailorResumeToggle />
    </div>
  );
};

export default TabDownloadTailorToolbar;

const EllipseIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M12.75 9C12.75 9.41421 13.0858 9.75 13.5 9.75C13.9142 9.75 14.25 9.41421 14.25 9C14.25 8.58579 13.9142 8.25 13.5 8.25C13.0858 8.25 12.75 8.58579 12.75 9Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.25 9C8.25 9.41421 8.58579 9.75 9 9.75C9.41421 9.75 9.75 9.41421 9.75 9C9.75 8.58579 9.41421 8.25 9 8.25C8.58579 8.25 8.25 8.58579 8.25 9Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.75 9C3.75 9.41421 4.08579 9.75 4.5 9.75C4.91421 9.75 5.25 9.41421 5.25 9C5.25 8.58579 4.91421 8.25 4.5 8.25C4.08579 8.25 3.75 8.58579 3.75 9Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
