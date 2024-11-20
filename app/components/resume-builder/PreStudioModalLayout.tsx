"use client";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import PreStudioResumeOption from "./PreStudioResumeOption";
import UploadResumeBox from "./UploadResumeBox";
import TailorResumeBox from "./TailorResumeBox";

const PreStudioModalLayout = () => {
  const [isOpen, setIsOpen] = useState(true); // Modal state
  const [activeModal, setActiveModal] = useState("resumeOption");

  const handleCancel = () => {
    console.log("Action canceled!");
    setIsOpen(false); // Close the modal
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* Modal */}
      <PreStudioModalContainer
        open={isOpen}
        config={{
          handleCancel: handleCancel,
        }}
        children={
          activeModal === "resumeOption" ? (
            <PreStudioResumeOption setActiveModal={setActiveModal} />
          ) : activeModal === "uploadResume" ? (
            <UploadResumeBox setActiveModal={setActiveModal} />
          ) : activeModal === "tailorResume" ? (
            <TailorResumeBox />
          ) : null
        }
      />
    </div>
  );
};

export default PreStudioModalLayout;
