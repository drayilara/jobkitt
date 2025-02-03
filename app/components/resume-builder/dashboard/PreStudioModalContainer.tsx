/* @ts-nocheck */
import { Dialog, DialogPanel } from "@headlessui/react";
import {useState} from "react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";
import PreStudioResumeOption from "./PreStudioResumeOption";
import UploadResumeBox from "./UploadResumeBox";
import TailorResumeBox from "./TailorResumeBox";
import Tagger from "@/app/components/shared/Tagger";
import ConfirmationModal from "@/app/components/shared/ConfirmationModal";

export default function PreStudioModalContainer({
  open,
  config,
  activeModal,
  setActiveModal,
}) {
  const {
    handleCancel, 
    activeMode,
    setActiveMode, 
    changeModal,
    tailorResumeLoadingState, 
    handleFileChange,
    clearFile,
    handleParseResume,
    autoImproveResume,
    setAutoImproveResume,
    resumeFile,
    parsingResume,
    tailorResumeModalAction,
    tailorResumeModalButtonText = "Go to studio",
    handleCancelTagger,
    handleConfirmCancelResearchContext,
    handleCancelConfirmation,
    isTaggerVisible,
    isConfirmationOpen,
  } = config;

  const uploadResumeConfig = {
    handleFileChange,
    clearFile,
    handleParseResume,
    autoImproveResume,
    setAutoImproveResume,
    resumeFile,
    parsingResume,
  }

  return (
    <AnimatePresence>
      <Dialog className="z-[200] fixed inset-0" open={open} onClose={() => {}}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />
        <div className="fixed inset-0 z-100 w-screen overflow-y-auto relative">
          
          <div className="flex min-h-full justify-center p-6 max-xsm:p-4 text-center items-center sm:p-0">
            <DialogPanel
              as={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative transform rounded-[16px] bg-jkitt-neutral-50  max-h-[90vh]
                overflow-y-auto  text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in md: my-4 lg:my-10   data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              {isTaggerVisible && (
                <Tagger text="Using research context" onCancel={handleConfirmCancelResearchContext} />
              )}
              <div className="flex justify-end items-center absolute top-[47px] right-[66px] max-lg:top-[27px] max-lg:right-9 max-sm:top-5 max-sm:right-5 max-xsm:right-4">
                <div
                  onClick={() => handleCancel()}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  <CancelIcon />
                </div>
              </div>
              <div className="w-full flex justify-center items-center">
                {activeModal === "resumeOption" ? (
                  <PreStudioResumeOption changeModal={changeModal} setActiveModal={setActiveModal} activeMode={activeMode} setActiveMode={setActiveMode} />
                ) : activeModal === "uploadResume" ? (
                  <UploadResumeBox setActiveModal={setActiveModal} config={uploadResumeConfig} />
                ) : activeModal === "tailorResume" ? (
                  <TailorResumeBox loading={tailorResumeLoadingState} action={tailorResumeModalAction} buttonText={tailorResumeModalButtonText}/>
                ) : null}
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
