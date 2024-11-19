"use client";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import PreStudioResumeOption from "./PreStudioResumeOption";

const PreStudioModalLayout = () => {
  const [isOpen, setIsOpen] = useState(true); // Modal state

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
        children={<PreStudioResumeOption />}
      />
    </div>
  );
};

export default PreStudioModalLayout;
