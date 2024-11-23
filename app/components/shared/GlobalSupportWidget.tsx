import React, { useState } from "react";
import { PiQuestionMarkThin } from "react-icons/pi";
import { Tooltip } from 'react-tooltip'
import BasicInputModal from "@/app/components/shared/BasicInputModal"
import { useForm } from "react-hook-form";
import toast from 'react-hot-toast';
import {pushFeedbackToSlack} from "@/app/lib/actions";

const SupportWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openFeedbackModal, setOpenFeedbackModal] = useState(false);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  const toggleWidget = () => {
    setIsOpen(!isOpen);
  };

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


    const pushUserToSlackCommunity = () => {
        window.open("https://jobkitt.slack.com/archives/C077XPE28RW", "_blank");
    };


   const handleOk = async (data) => {
    try {
        setSubmittingFeedback(true)
        await pushFeedbackToSlack(data)
        handleCancel();
        toast.success("Feedback submitted successfully!");
    } catch (error) {
      console.log("Error submitting feedback: ", error)
      toast.error("Failed to submit feedback. Please try again.");
    } finally{
        setSubmittingFeedback(false)
    }
  };


  const handleCancel = () => {
    setOpenFeedbackModal(false)
  };

   // Config object for BasicInputModal
  const config = {
    title: "We Value Your Feedback",
    cancelText: "Cancel",
    okText: "Submit",
    handleOk,
    handleCancel,
    fields: [
      {
        label: "Email Address",
        name: "email",
        placeholder: "Enter your email",
        type: "email",
      },
      {
        label: "Feedback",
        name: "feedback",
        placeholder: "Write your feedback here...",
        type: "textarea",
        validation: {
          required: "Feedback is required", 
        },
      },
    ],
    register: (name) =>
      register(name, config.fields.find((field) => field.name === name)?.validation),
    handleSubmit,
    errors,
    loading: submittingFeedback,
  };


  return (
    <div className="fixed bottom-4 left-4">
        <BasicInputModal open={openFeedbackModal} config={config}/>
      {isOpen && (
        <div className="bg-black text-white p-4 rounded-lg shadow-lg mb-2 px-4 py-4">
          <ul>
            <li onClick={pushUserToSlackCommunity} className="mb-2 cursor-pointer hover:bg-jkitt-purple-500 px-4 rounded-md font-[400] text-[12px]">Get help</li>
            <li onClick={pushUserToSlackCommunity} className="mb-2 cursor-pointer hover:bg-jkitt-purple-500 px-4 rounded-md font-[400] text-[12px]">
              Join community
            </li>
            <li onClick={() => setOpenFeedbackModal(true)} className="cursor-pointer hover:bg-jkitt-purple-500 px-4 rounded-md font-[400] text-[12px]">Give feedback</li>
          </ul>
        </div>
      )}
      <Tooltip id="support-widget-tooltip" />
      <button
        data-tooltip-id="support-widget-tooltip" data-tooltip-content="Get help"
        onClick={toggleWidget}
        className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg focus:outline-none hover:bg-gray-800"
      >
        <PiQuestionMarkThin style={{ color: 'white', fontSize: "30px" }}/>
      </button>
    </div>
  );
};

export default SupportWidget;
