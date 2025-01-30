"use client";
import FolderDirectoryCont from "../../shared/FolderDirectoryCont";
import GreyResumeBuilderIcon from "../../icons/GreyResumeBuilderIcon";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import EmptyResumeBox from "./EmptyResumeBox";
import PopulatedResumeBox from "./PopulatedResumeBox";
import Button from "../../shared/Button";
import useIsXs from "@/app/hooks/useIsXs"
import Tagger from "@/app/components/shared/Tagger";


const ResumeBuilderWrapper = ({config}) => {
  const {
    isOpen,
    setIsOpen,
    activeModal,
    setActiveModal,
    activeMode,
    setActiveMode,
    handleCancel,
    changeModal,
    tailorResumeLoadingState,
    tailorResumeLoadingStateUpdater,
    handleFileChange,
    clearFile,
    handleParseResume,
    autoImproveResume,
    setAutoImproveResume,
    resumeFile,
    parsingResume,
    tailorResumeModalAction,
    resumes, 
    loadingResumes,
    handleCancelTagger,
    handleConfirmCancelResearchContext,
    handleCancelConfirmation,
    isTaggerVisible,
    isConfirmationOpen,
  } = config;

  console.log("loading resumes: ", loadingResumes)
  const isXs = useIsXs();

  return (
    <main className="w-full">
      <FolderDirectoryCont
        directory={"Resume builder"}
        icon={<GreyResumeBuilderIcon />}
        subDirectory={"Resumes"}
      />
      <div className="h-10 flex justify-between items-center mt-[50px] sm:mb-[72px] max-sm:mt-10 ">
        <div className="text-jkitt-dark-500 text-[32px] font-bold  leading-[38.40px]">
          📥 Resumes
        </div>
        {!isXs && <Button
          type="button"
          colorScheme="primary"
          onClick={() => setIsOpen(true)}
          iconPath="/assets/icons/white_plus_icon.svg"
          iconPosition="left"
          >
            Add Resume
          </Button>
        }
      </div>
      <section>
        {loadingResumes ? (
          <p>Loading...</p>
        ) : resumes.length === 0 ? (
          <EmptyResumeBox onClick={() => setIsOpen(true)} />
        ) : (
          <PopulatedResumeBox onClick={() => setIsOpen(true)} resumeArr={resumes} />
        )}

        <div className="flex justify-center items-center relative">
          <PreStudioModalContainer
            open={isOpen}
            config={{
              handleCancel: handleCancel,
              setActiveMode,
              activeMode,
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
              handleCancelTagger,
              handleConfirmCancelResearchContext,
              handleCancelConfirmation,
              isTaggerVisible,
              isConfirmationOpen,
            }}
            activeModal={activeModal}
            setActiveModal={setActiveModal}
          />
        </div>
      </section>
    </main>
  );
};

export default ResumeBuilderWrapper;
