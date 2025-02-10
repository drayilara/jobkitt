import { useState, useEffect } from "react";
import FormSwitch from "./form-section/FormSwitch";
import PreStudioModalContainer from "../dashboard/PreStudioModalContainer";
import { useResumeBuilder } from '@/app/context/ResumeBuilderContext';
import toast from 'react-hot-toast';
import { Tooltip } from 'react-tooltip'
import useIsMobile from "@/app/hooks/useIsMobile";
import {
  updateResume,
  fetchResumeData
} from "@/app/lib/db";
import { useSearchParams } from "next/navigation";


const ResumeTailorIndicator = () => {
  const { jobDescription, setJobDescription, inTailorMode, setInTailorMode } = useResumeBuilder();
  const [openJobDescriptionModal, setOpenJobDescriptionModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("resumeId");
  const chatId = searchParams.get("chatId");

  const handleCancel = () => {
    setOpenJobDescriptionModal(false);
  };

  const handleUpdateJobDescription = async (e) => {
    e.preventDefault();
    setLoading(true)
    const newTailorMode = jobDescription ? true : false;
    await updateResume(resumeId, "jobDescription", jobDescription);
    await updateResume(resumeId, "tailorMode", newTailorMode)
    setJobDescription(jobDescription);
    if(chatId) {
      setInTailorMode(true)
    }else {
      setInTailorMode(newTailorMode);
    }
    setInTailorMode(newTailorMode);
    setLoading(false)
    handleCancel();
  };


  const handleTailorModeToggle = async (newTailorMode) => {
  try {
    console.log("new tailor mode: ", newTailorMode);
    await updateResume(resumeId, "tailorMode", newTailorMode);

    if (!jobDescription && newTailorMode && chatId) {
      setInTailorMode(true);
      setOpenJobDescriptionModal(false);
    } else if(!jobDescription && newTailorMode && !chatId) {
      setInTailorMode(false);
      setOpenJobDescriptionModal(true);
    }else {
      setInTailorMode(newTailorMode);
    }
  } catch (error) {
    console.error("Error updating tailorMode:", error);
  }
};

useEffect(() => {
  if(chatId) {
    setInTailorMode(true);
  }
}, [chatId])



const mobile = useIsMobile();
  return (
    <div>
      <Tooltip id="tailorModetip" />
    <div data-tooltip-id="tailorModetip" data-tooltip-content={mobile?"":"Create suggestions that match a specific job description"} className="flex h-8 items-center justify-center gap-2 bg-jkitt-neutral-300 px-3 py-1 rounded-lg max-w-max mx-auto">
      <FormSwitch
        enabled={inTailorMode}
        setEnabled={handleTailorModeToggle}
        label={"Tailor Resume"}
        gap={"gap-2"}
        size="w-[24px] h-[12px]"
        circleSize="w-[8px] h-[8px]"
        customTranslate="group-data-[checked]:translate-x-[11px]"
      />
      <MagicWandIcon width="14" height="14" />
      <div className="flex justify-center items-center">
        <PreStudioModalContainer
          open={openJobDescriptionModal}
          config={{
            handleCancel: handleCancel,
            tailorResumeModalButtonText: jobDescription ? "Update job description" : "Add job description",
            tailorResumeModalAction: handleUpdateJobDescription,
            tailorResumeLoadingState: loading
          }}
            activeModal={"tailorResume"}
            setActiveModal={() => {}}
        />
      </div>
    </div>
      <p className="text-[12px] font-medium text-indigo-600 max-[1300px]:text-white underline text-center cursor-pointer mt-1" onClick={() => setOpenJobDescriptionModal(true)}>update job description</p>
    </div>
  );
};

export default ResumeTailorIndicator;

const MagicWandIcon = ({ width = "18", height = "19" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 18 19"
      fill="none"
    >
      <path
        d="M14.6253 6.125L13.5078 7.2425L11.2578 4.9925L12.3753 3.875C12.6903 3.56 13.0953 3.41 13.5003 3.41C13.9053 3.41 14.3103 3.56 14.6253 3.875C15.2478 4.4975 15.2478 5.5025 14.6253 6.125Z"
        fill="url(#paint0_linear_2346_15064)"
      />
      <path
        d="M12.9826 7.77499L4.87508 15.875C4.25258 16.4975 3.24758 16.4975 2.62508 15.875C2.00258 15.2525 2.00258 14.2475 2.62508 13.625L10.7326 5.52499L12.9826 7.77499Z"
        fill="url(#paint1_linear_2346_15064)"
      />
      <path
        d="M7.46288 3.12501L7.77038 2.08251C7.80038 1.98501 7.77038 1.88001 7.70288 1.80501C7.63538 1.73001 7.51538 1.70001 7.41788 1.73001L6.37538 2.03751L5.33288 1.73001C5.23538 1.70001 5.13038 1.73001 5.05538 1.79751C4.98038 1.87251 4.95788 1.97751 4.98788 2.07501L5.28788 3.12501L4.98038 4.16751C4.95038 4.26501 4.98038 4.37001 5.04788 4.44501C5.12288 4.52001 5.22788 4.54251 5.32538 4.51251L6.37538 4.21251L7.41788 4.52001C7.44788 4.52751 7.47038 4.53501 7.50038 4.53501C7.57538 4.53501 7.64288 4.50501 7.70288 4.45251C7.77788 4.37751 7.80038 4.27251 7.77038 4.17501L7.46288 3.12501Z"
        fill="url(#paint2_linear_2346_15064)"
      />
      <path
        d="M4.46288 7.62501L4.77038 6.58251C4.80038 6.48501 4.77038 6.38001 4.70288 6.30501C4.62788 6.23001 4.52288 6.20751 4.42538 6.23751L3.37538 6.53751L2.33288 6.23001C2.23538 6.20001 2.13038 6.23001 2.05538 6.29751C1.98038 6.37251 1.95788 6.47751 1.98788 6.57501L2.28788 7.62501L1.98038 8.66751C1.95038 8.76501 1.98038 8.87001 2.04788 8.94501C2.12288 9.02001 2.22788 9.04251 2.32538 9.01251L3.36788 8.70501L4.41038 9.01251C4.43288 9.02001 4.46288 9.02001 4.49288 9.02001C4.56788 9.02001 4.63538 8.99001 4.69538 8.93751C4.77038 8.86251 4.79288 8.75751 4.76288 8.66001L4.46288 7.62501Z"
        fill="url(#paint3_linear_2346_15064)"
      />
      <path
        d="M15.7128 11.375L16.0203 10.3325C16.0503 10.235 16.0203 10.13 15.9528 10.055C15.8778 9.98 15.7728 9.9575 15.6753 9.9875L14.6328 10.295L13.5903 9.9875C13.4928 9.9575 13.3878 9.9875 13.3128 10.055C13.2378 10.13 13.2153 10.235 13.2453 10.3325L13.5528 11.375L13.2453 12.4175C13.2153 12.515 13.2453 12.62 13.3128 12.695C13.3878 12.77 13.4928 12.7925 13.5903 12.7625L14.6328 12.455L15.6753 12.7625C15.6978 12.77 15.7278 12.77 15.7578 12.77C15.8328 12.77 15.9003 12.74 15.9603 12.6875C16.0353 12.6125 16.0578 12.5075 16.0278 12.41L15.7128 11.375Z"
        fill="url(#paint4_linear_2346_15064)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_2346_15064"
          x1="13.175"
          y1="3.41"
          x2="13.175"
          y2="7.2425"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_2346_15064"
          x1="7.57039"
          y1="5.52499"
          x2="7.57039"
          y2="16.3419"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_2346_15064"
          x1="6.37599"
          y1="1.71838"
          x2="6.37599"
          y2="4.53501"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_2346_15064"
          x1="3.37538"
          y1="6.21838"
          x2="3.37538"
          y2="9.02537"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint4_linear_2346_15064"
          x1="14.6365"
          y1="9.97464"
          x2="14.6365"
          y2="12.7754"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
      </defs>
    </svg>
  );
};
