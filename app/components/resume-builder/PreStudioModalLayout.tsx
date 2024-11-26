"use client";
import WhitePlusIcon from "../icons/WhitePlusIcon";
import FolderDirectoryCont from "../shared/FolderDirectoryCont";
import GreyResumeBuilderIcon from "../icons/GreyResumeBuilderIcon";
import PreStudioBtn from "./PreStudioBtn";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import EmptyResumeBox from "./EmptyResumeBox";
import PopulatedResumeBox from "./PopulatedResumeBox";
import Button from "../shared/Button";

const resumes = [
  // { resumePreview: "/assets/icons/ResumeSample.svg", resumeTitle: "Untitled" },
];

const ResumeBuilderWrapper = () => {
  const [isOpen, setIsOpen] = useState(resumes.length === 0);

  const handleCancel = () => {
    setIsOpen(false);
  };

  return (
    <main className="w-full">
      <FolderDirectoryCont
        directory={"Resume builder"}
        icon={<GreyResumeBuilderIcon />}
        subDirectory={"Resumes"}
      />
      <div className="h-10 flex justify-between items-center mt-[150px] sm:mb-[72px] max-sm:mt-10 ">
        <div className="text-jkitt-dark-500 text-[32px] font-bold  leading-[38.40px] max-sm:text-base">
          📥 Resumes
        </div>
        <Button
          type="button"
          colorScheme="primary"
          onClick={() => setIsOpen(true)}
          iconPath="/assets/icons/white_plus_icon.svg"
          iconPosition="left"
        >
          Add Resume
        </Button>

        {/* 
          btnClass={
            " px-8 py-2 "
          }
  */}
      </div>
      <section className="sm:h-[699px] h-full">
        {resumes.length === 0 ? (
          <EmptyResumeBox onClick={() => setIsOpen(true)} />
        ) : (
          <PopulatedResumeBox
            onClick={() => setIsOpen(true)}
            resumeArr={resumes}
          />
        )}
        <div className="flex justify-center items-center ">
          {/* Modal */}
          <PreStudioModalContainer
            open={isOpen}
            config={{
              handleCancel: handleCancel,
            }}
          />
        </div>
      </section>
    </main>
  );
};

export default ResumeBuilderWrapper;
