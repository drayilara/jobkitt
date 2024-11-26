"use client";
import WhitePlusIcon from "../icons/WhitePlusIcon";
import FolderDirectoryCont from "../shared/FolderDirectoryCont";
import GreyResumeBuilderIcon from "../icons/GreyResumeBuilderIcon";
import PreStudioBtn from "./PreStudioBtn";
import { useState } from "react";
import PreStudioModalContainer from "./PreStudioModalContainer";
import EmptyResumeBox from "./EmptyResumeBox";
import PopulatedResumeBox from "./PopulatedResumeBox";

const resumes = [
  { resumePreview: "/assets/icons/ResumeSample.svg", resumeTitle: "Untitled" },
];

const ResumeBuilderWrapper = () => {
  const [isOpen, setIsOpen] = useState(resumes.length === 0); // Modal state

  const handleCancel = () => {
    setIsOpen(false); // Close the modal
  };

  return (
    <main className="w-full">
      <FolderDirectoryCont
        directory={"Resume builder"}
        icon={<GreyResumeBuilderIcon />}
        subDirectory={"Resumes"}
      />
      <div className="h-10 flex justify-between items-center mt-[150px] mb-[72px] max-sm:flex-col ">
        <div className="text-jkitt-dark-500 text-[32px] font-bold  leading-[38.40px]">
          📥 Resumes
        </div>

        <PreStudioBtn
          onClick={() => setIsOpen(true)}
          btnClass={
            " px-8 py-2 bg-gradient-to-b from-[#6b41f6] to-[#8967f8] justify-center items-center gap-2 flex max-sm:mt-5"
          }
          isIcon={<WhitePlusIcon />}
          cta={"Add Resume"}
          type="button"
          isNextBtn
        />
      </div>
      <section className="lg:h-[699px] h-[430px]">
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
