+"use client";
import { FaCut, FaPen } from "react-icons/fa";
import ResumeTailorIndicator from "../ResumeTailorIndicator";
import DownloadPDFResumeButton from "@/app/components/resume-builder/studio/DownloadPDFResume";
import TabButton from "./TabButton";
import { useState } from "react";
import { HiDocument } from "react-icons/hi2";
import { GrDocument } from "react-icons/gr";

const TabDownloadTailorToolbar = ({
  setStudioDisplay,
  studioDisplay,
  setShowPreview,
  showPreview,
}) => {
  const [showTailorIndicator, setShowTailorIndicator] = useState(false);
  const [activeTab, setActiveTab] = useState("templateSection");
  return (
    <div
      className="space-y-4 bg-jkitt-purple-600 w-full p-4  h-[150px]"

    >
      <div className={`grid gap-2 items-center justify-items-center ${(studioDisplay === "templateSection" && !showTailorIndicator)? "mb-9": "" }`}
  style={{ gridTemplateColumns: "repeat(auto-fit, minmax(50px, 1fr))" }}
      >
        <TabButton
          colorScheme={activeTab === "formSection" ? "primary" : "light"}
          iconPath={<FaPen />}
          onClick={() => {
            setShowPreview(false);
            setActiveTab("formSection");
            setStudioDisplay("formSection");
          }}
        >
          {""}
        </TabButton>

        <TabButton
          colorScheme={activeTab === "templateSection" ? "primary" : "light"}
          iconPath={<GrDocument />}
          onClick={() => {
            setStudioDisplay("templateSection");
            setActiveTab("templateSection");
          }}
        >
                    {""}
        </TabButton>

        {showPreview && studioDisplay === "formSection" && (
          <DownloadPDFResumeButton />
        )}

        <TabButton
          colorScheme={activeTab === "tailor" ? "primary" : "light"}
          iconPath={<FaCut />}
          onClick={() => {
            setActiveTab("tailor");
            setShowTailorIndicator(!showTailorIndicator);
          }}
        >
                    {""}
        </TabButton>
      </div>

      <div
        className={`transition-all duration-300 ease-in-out ${
          showTailorIndicator
            ? "opacity-100 max-h-[200px]"
            : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        {showTailorIndicator && <ResumeTailorIndicator />}
      </div>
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

{
  /* <div className="flex  items-center justify-center gap-[8px]  flex-wrap">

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

<Button
  colorScheme={
    studioDisplay === "templateSection" ? "primary" : "light"
  }
  iconPath={<FaPen />}
  onClick={() => setStudioDisplay("templateSection")}
>
  Templates
</Button>

{showPreview && studioDisplay === "formSection" && (
  <DownloadPDFResumeButton />
)}
</div> */
}
