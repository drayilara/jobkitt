import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import WhitePlusIcon from "../../icons/WhitePlusIcon";
import GreenCheckMark from "../../icons/GreenCheckMark";
import ImproveResumeToggleBtn from "./ImproveResumeToggleBtn";
import { Tooltip } from "react-tooltip";
import Button from "../../shared/Button";

const UploadResumeBox = ({ setActiveModal }) => {
  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFileUrl(url);
      setFileName(file.name);
    }
  };

  const clearFile = () => {
    setFileUrl(null);
    setFileName(null);
    setValue("resume", null);
  };

  const onSubmit = (data: any) => {
    setIsLoading(true);
    // Simulate a task (e.g., API call)
    setTimeout(() => {
      console.log("Action confirmed!");
      setIsLoading(false);
      setActiveModal("tailorResume");
    }, 2000);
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
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center mt-11 w-full"
      >
        <div
          className={`sm:w-[377px] w-full h-[241px] border  border-[#DEDEDE] rounded-[10px] ${
            fileUrl ? "" : "border-dashed"
          } relative flex justify-center items-center`}
        >
          <input
            type="file"
            accept=".pdf, .doc, .docx, .txt"
            className="h-full w-full opacity-0 absolute top-0 cursor-pointer"
            {...register("resume", {
              required: true,
            })}
            onChange={handleFileChange}
          />
          {fileUrl ? (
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
                  {fileName}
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
        {fileUrl && (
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
            disabled={isSubmitting}
            iconPath="/assets/icons/purple_left_arrow.svg"
            iconPosition="left"
          >
            Back
          </Button>

          {fileUrl && (
            <Button
              type="submit"
              colorScheme={"primary"}
              onClick={() => {}}
              disabled={isSubmitting}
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
