"use client";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import PreStudioResumeOption from "./PreStudioResumeOption";
import UploadResumeBox from "./UploadResumeBox";
import TailorResumeBox from "./TailorResumeBox";

const PreStudioModalLayout = () => {
  const [isOpen, setIsOpen] = useState(true); // Modal state
  const [activeModal, setActiveModal] = useState(0);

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
          activeModal === 0 ? (
            <PreStudioResumeOption setActiveModal={setActiveModal} />
          ) : activeModal === 1 ? (
            <UploadResumeBox setActiveModal={setActiveModal} />
          ) : activeModal === 2 ? (
            <TailorResumeBox />
          ) : null
        }
      />
    </div>
  );
};

export default PreStudioModalLayout;
