"use client";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import ConfirmationModal from "../shared/ConfirmationModal";

const Test = () => {
  const [isOpen, setIsOpen] = useState(false); // Modal state
  const [isLoading, setIsLoading] = useState(false); // Loading state

  const handleConfirm = () => {
    setIsLoading(true);
    // Simulate a task (e.g., API call)
    setTimeout(() => {
      console.log("Action confirmed!");
      setIsLoading(false);
      setIsOpen(false); // Close the modal after action
    }, 2000);
  };

  const handleCancel = () => {
    console.log("Action canceled!");
    setIsOpen(false); // Close the modal
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Open Confirmation Modal
      </button>

      {/* Confirmation Modal */}
      <ConfirmationModal
        open={isOpen}
        config={{
          title: "Delete Item",
          subtext:
            "Are you sure you want to delete this item? This action cannot be undone.",
          cancelText: "Cancel",
          okText: "Delete",
          handleOk: handleConfirm,
          handleCancel: handleCancel,
          loading: isLoading,
        }}
      />
    </div>
  );
};

export default Test;
