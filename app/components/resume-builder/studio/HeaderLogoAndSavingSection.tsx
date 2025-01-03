"use client";
import { useEffect } from "react";
import useIsMobile from "@/app/hooks/useIsMobile";
import useIsXs from "@/app/hooks/useIsXs";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { useState, useRef } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import _ from "lodash";
import { updateResume, fetchResumeData } from "@/app/lib/db";
import { useSearchParams } from "next/navigation";

const HeaderLogoAndSavingSection = () => {
  const isMobile = useIsMobile();
  const isXs = useIsXs();
  const { setResumeName, resumeName, resumeSaveState, setResumeSaveState } =
    useResumeBuilder();
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("resumeId");

  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);

  const handleEditClick = () => {
    setIsEditing(true);
    // Optional: Focus the input when editing begins
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleInputChange = (e) => {
    setResumeName(e.target.value);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    // If in editing mode and user presses backspace on empty input
    if (isEditing && e.key === "Backspace") {
      // Reset the resume name (empty)
      setResumeName("");
    }
  };

  useEffect(() => {
    const debouncedUpdate = _.debounce(async (name) => {
      try {
        await updateResume(resumeId, "title", name);
        console.log("Resume name updated:", name);
      } catch (error) {
        console.error("Error updating resume name:", error);
      }
    }, 1000);

    debouncedUpdate(resumeName);

    return () => {
      debouncedUpdate.cancel();
    };
  }, [resumeName, resumeId]);

  useEffect(() => {
    const fetchAndSetResumeTitle = async () => {
      try {
        setResumeSaveState("saving");
        const title = await fetchResumeData(resumeId, "title");
          setResumeName(title); // Only update if different
        setResumeSaveState("saved");
      } catch (error) {
        console.error("Error fetching resume:", error);
        setResumeSaveState("error");
      }
    };

    if (resumeId) {
      fetchAndSetResumeTitle();
    }
  }, [resumeId]);

  return (
    <div
      className={`flex items-center space-x-[${
        isXs ? "12px" : "24px"
      }] flex-wrap gap-y-1 ${isXs && "py-5"} max-xsm:space-x-2`}
    >
      {/* Logo and Studio Name */}
      {isXs ? (
        <div className="m-0 ml-[11px]">
          <Logo />
        </div>
      ) : (
        <div className="flex items-center space-x-[8px] py-[5px]">
          <Logo />
          <div className={`flex font-[600] space-x-[4px] text-[16px]`}>
            <span className="text-jkitt-dark-500">Jobkitt</span>
            <span className="text-gradient">Studio</span>
          </div>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div
        className={`flex items-center space-x-[12px] max-xsm:space-x-[6px] text-[14px] font-[500] text-jkitt-dark-200 ${
          isMobile ? "bg-jkitt-neutral-200" : "bg-jkitt-neutral-50"
        }`}
      >
        <span>Resume Builder</span>
        <span>/</span>
        <div className="flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={resumeName}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Untitled"
            className={`placeholder:font-[500] placeholder:text-[14px] max-xsm:px-0 max-xsm:w-[75px] placeholder:text-jkitt-dark-200 focus:outline-none focus:ring-0 focus:border-none border-none w-[100px] ${
              isMobile ? "bg-jkitt-neutral-200" : "bg-jkitt-neutral-50"
            } ${isEditing ? "bg-purple-200" : ""}`}
          />
          <div onClick={handleEditClick} className="cursor-pointer">
            <EditIcon />
          </div>
        </div>
      </div>

      {/* Saved Status */}
      <div
        className={`flex items-center space-x-[${
          isMobile ? "8px" : "12px"
        }] text-jkitt-purple-500 font-[500]`}
      >
        {resumeSaveState === "saving" ? (
          <AiOutlineLoading className="animate-spin text-indigo-600" />
        ) : (
          <CloudIcon />
        )}
        {!isXs && <span>{resumeSaveState}</span>}
      </div>
    </div>
  );
};

export default HeaderLogoAndSavingSection;

const Logo = () => {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_2284_21443)">
        <path
          d="M15.4313 0.0221558H4.00349C1.80516 0.0221558 0.0234375 1.80387 0.0234375 4.00221V11.9978C0.0234375 14.1957 1.80516 15.9778 4.00349 15.9778H15.4313C17.6292 15.9778 19.4114 14.1961 19.4114 11.9978V4.00221C19.4109 1.80387 17.6292 0.0221558 15.4313 0.0221558ZM10.3592 11.7766C5.88227 13.5433 1.9656 13.2844 1.61103 11.1987C1.25646 9.1129 4.59828 5.99002 9.07518 4.22337C13.5521 2.45673 17.4688 2.71556 17.8233 4.80132C18.1779 6.88709 14.8361 10.01 10.3592 11.7766Z"
          fill="#6B41F6"
          stroke="#6B41F6"
          stroke-width="0.0443213"
          stroke-miterlimit="10"
        />
      </g>
      <defs>
        <clipPath id="clip0_2284_21443">
          <rect width="19.4318" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

const EditIcon = () => {
  return (
    <svg
      className="cursor-pointer"
      width="19"
      height="18"
      viewBox="0 0 19 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.43164 12V15L6.43164 15L14.5831 6.84851C14.8801 6.55149 15.0286 6.40296 15.0843 6.23171C15.1332 6.08108 15.1332 5.91888 15.0843 5.76825C15.0286 5.597 14.8801 5.44846 14.5831 5.15145L13.2802 3.84851L13.2796 3.848C12.983 3.55133 12.8346 3.40296 12.6635 3.34735C12.5128 3.2984 12.3505 3.2984 12.1999 3.34735C12.0286 3.40299 11.8801 3.55149 11.5831 3.84851L3.43164 12Z"
        stroke="#11092D"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

const CloudIcon = () => {
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8.81246 7.19402C9.7742 5.69973 11.4529 4.70831 13.3643 4.70831C16.2449 4.70831 18.5995 6.95976 18.7646 9.79889C18.828 9.79622 18.8917 9.79487 18.9557 9.79487C21.4286 9.79487 23.4333 11.7995 23.4333 14.2724C23.4333 16.7453 21.4286 18.75 18.9557 18.75H7.30704C4.06215 18.75 1.43164 16.1195 1.43164 12.8746C1.43164 9.6297 4.06215 6.99919 7.30704 6.99919C7.8267 6.99919 8.33142 7.06684 8.81246 7.19402ZM15.4628 11.5303C15.7557 11.2374 15.7557 10.7626 15.4628 10.4697C15.1699 10.1768 14.695 10.1768 14.4021 10.4697L11.4324 13.4393L9.96276 11.9697C9.66987 11.6768 9.195 11.6768 8.9021 11.9697C8.60921 12.2626 8.60921 12.7374 8.9021 13.0303L10.9021 15.0303C11.195 15.3232 11.6699 15.3232 11.9628 15.0303L15.4628 11.5303Z"
        fill="#6B41F6"
      />
    </svg>
  );
};
