import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import WhitePlusIcon from "../../icons/WhitePlusIcon";
import GreenCheckMark from "../../icons/GreenCheckMark";
import ImproveResumeToggleBtn from "./ImproveResumeToggleBtn";
import { Tooltip } from "react-tooltip";
import Button from "../../shared/Button";
import toast from 'react-hot-toast';
import extractTextFromPDF from "@/app/lib/pdf-to-text-parser";
import readTextFile from "@/app/lib/read-txt-file";
import docxToTextRequest from "@/app/lib/docx-to-text-request"
import parseResumeRequest from "@/app/lib/parse-resume-request"

const UploadResumeBox = ({ setActiveModal }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState({ resume: false });
  const [autoImproveResume, setAutoImproveResume] = useState(true);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {

    const validExtensions = [".pdf", ".docx", ".txt"];
    const fileName = file.name.toLowerCase();

    if (!validExtensions.some((ext) => fileName.endsWith(ext))) {
      toast("Invalid file type. Please upload a .docx, .pdf, or .txt file.");
      return;
    }

      setResumeFile(file);
      setErrors({ ...errors, resume: false });
    }
  };

  const clearFile = () => {
    setResumeFile(null);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    if (!resumeFile) {
      setErrors({ ...errors, resume: true });
      return;
    }

    const fileName = resumeFile.name.toLowerCase();
    let resumeText;

    if (fileName.endsWith(".pdf")) {
      resumeText = await extractTextFromPDF(URL.createObjectURL(resumeFile));
      console.log("pdf text:", resumeText);
    } else if (fileName.endsWith(".docx")) {
      resumeText = await docxToTextRequest(resumeFile);
      console.log("docx text:", resumeText);
    } else if (fileName.endsWith(".txt")) {
      resumeText = await readTextFile(resumeFile);
      console.log("txt text:", resumeText);
    } else {
      toast("Unsupported file type. Please upload a .docx, .pdf, or .txt file.");
      return;
    }

    const parsedResume = await parseResumeRequest(resumeText, autoImproveResume)

    console.log("Parsed resume: ", parsedResume);
    setActiveModal("tailorResume");
  } catch (error) {
    console.error("Error processing file:", error);
    toast.error("An error occured, please try again")
  } finally {
    setIsLoading(false);
  }
};

  return (
    <section className="text-center w-full lg:mt-[100px] mt-16 px-[78px] max-sm:px-5 max-xsm:px-3 lg:min-w-[962px]">
      <h2 className="text-[25px] text-jkitt-dark-500 font-semibold leading-[120%]">
        Upload and Enhance Your Resume
      </h2>
      <p className="text-jkitt-dark-300 font-medium mt-1  text-base">
        Upload your existing resume, and we’ll help you polish it to{" "}
        <br className="max-sm:hidden" /> perfection or tailor it for your next
        opportunity.
      </p>
      <form
        onSubmit={onSubmit}
        className="flex flex-col items-center mt-11 w-full"
      >
        <div
          className={`sm:w-[377px] w-full h-[241px] border  border-[#DEDEDE] rounded-[10px] ${
            resumeFile ? "" : "border-dashed"
          } relative flex justify-center items-center`}
        >
          <input
            type="file"
            accept=".pdf, .docx, .txt"
            className="h-full w-full opacity-0 absolute top-0 cursor-pointer"
            onChange={handleFileChange}
          />
          {resumeFile ? (
            <div className="flex flex-col items-center gap-[14px]">
              <Image
                className="cursor-pointer"
                src={"/assets/icons/uploaded_document_icon.svg"}
                alt="button icon"
                width={60}
                height={60}
              />
              <div className="flex gap-3 items-center">
                <GreenCheckMark />
                <span className="text-sm  font-medium text-center text-jkitt-dark-500">
                  {resumeFile?.name}
                </span>
              </div>
              <div
                className="px-8 py-2 h-10 bg-gradient-to-b from-[#6B41F6] to-[#8967F8] text-white rounded-xl font-semibold flex items-center justify-center"
                onClick={clearFile}
              >
                Change
              </div>
            </div>
          ) : (
            <div className="flex flex-col  items-center justify-center gap-3 ">
              <span className="font-semibold text-base text-jkitt-dark-500 ">
                Choose file
              </span>
              <p className="text-sm text-jkitt-dark-200 font-medium">
                Drag or drop files from your computer.
              </p>
              <div className="px-8 py-2 h-10 bg-gradient-to-b from-[#6B41F6] to-[#8967F8] text-white rounded-xl flex items-center justify-center  gap-2 font-semibold text-sm">
                <WhitePlusIcon />
                <span> Browse</span>
              </div>
              <span className="text-xs leading-[150%] text-[#B5B3BE] font-medium">
                pdf, doc, docx, txt
              </span>
            </div>
          )}
        </div>
        {errors.resume && (
          <span className="text-red-500 text-sm mt-2">
            Please upload a resume file before proceeding.
          </span>
        )}
        {resumeFile && (
          <div
            className="flex gap-[15px]  items-center mt-[13px] sm:w-[377px] w-full"
            data-tooltip-id="resume-improvement-ttip"
            data-tooltip-content="We will make every single section the best version it can be."
          >
            <Tooltip id="resume-improvement-ttip" />
            <ImproveResumeToggleBtn />
            <span className="leading-[150%] text-sm font-medium text-jkitt-dark-500">
              Automatically improve your resume.
            </span>
          </div>
        )}

        <div className=" lg:mt-[58px] lg:mb-[62px] my-10 flex justify-between w-full">
          <Button
            type="button"
            colorScheme={"transparent"}
            onClick={() => setActiveModal("resumeOption")}
            disabled={isLoading}
            iconPath="/assets/icons/purple_left_arrow.svg"
            iconPosition="left"
          >
            Back
          </Button>

          {resumeFile && (
            <Button
              type="submit"
              colorScheme={"primary"}
              disabled={isLoading}
              iconPath={isLoading ? "/assets/icons/spinner.gif" : ""}
              iconPosition="left"
            >
              Next
            </Button>
          )}
        </div>
      </form>
    </section>
  );
};

export default UploadResumeBox;
