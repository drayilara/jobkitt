"use client";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";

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
      />
    </div>
  );
};

export default PreStudioModalLayout;
