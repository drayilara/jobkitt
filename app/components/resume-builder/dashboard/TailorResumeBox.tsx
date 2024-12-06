import { useForm } from "react-hook-form";
import Image from "next/image";
import Button from "../../shared/Button";
import {createResume} from "@/app/lib/db";
import {useState} from "react";
import {useResumeBuilder} from "@/app/context/ResumeBuilderContext";
import toast from 'react-hot-toast';

const TailorResumeBox = ({activeMode, setCreatingResume, creatingResume}) => {
  const {jobDescription, setJobDescription, setInTailorMode} = useResumeBuilder();

  const onSubmit = async (e) => {
    try{
        e.preventDefault();
        const resumeData = {
            jobDescription: jobDescription,
            tailorMode: jobDescription ? true : false,
            method: activeMode === "build" ? "build" : "upload" ,
            title: "",
            userId: "123"
        }
        setInTailorMode(jobDescription ? true : false)
        setCreatingResume(true)
        const resumeId = await createResume(resumeData)
        setCreatingResume(false)
        /* push to studio here */
    }catch(e) {
      console.log("error creating resume: ", e)
      toast.error("There was an issue, please try again.")
    }
  };

  return (
    <section className="w-full mt-[66px] px-[52px] max-sm:px-5 max-xsm:px-3 lg:min-w-[962px]">
      <h2 className="text-[25px] leading-[30px] text-jkitt-dark-500 font-semibold max-lg:text-center">
        Tailor Your Resume to Your Dream Job
      </h2>
      <p className="text-jkitt-dark-300 text-base font-medium mt-1 max-lg:text-center">
        Provide details about the job you’re targeting, and let our AI{" "}
        <br className="max-sm:hidden" /> craft a resume that highlights your
        most relevant skills and <br className="max-sm:hidden" />
        experiences.
      </p>
      <form onSubmit={onSubmit} className="mt-[42px]">
        <section className="flex justify-between w-full">
          <div className="flex  flex-col w-full">
            <label className="font-semibold text-xs leading-[18px] text-jkitt-dark-500">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              placeholder="Paste the job description or key requirements here"
              onChange={(e) => setJobDescription(e.target.value)}
              className="resize-none mt-2 placeholder:text-jkitt-dark-200 text-xs placeholder:font-medium leading-[18px] flex flex-start sm:w-[378px] w-full h-[155px] py-2 px-3 bg-jkitt-neutral-200 rounded-xl border-none focus:outline-none focus:ring-0"
            />
          </div>
          <div>
            <Image
              className=" max-lg:hidden"
              src={"/assets/icons/prestudio_flow_icon.svg"}
              alt="gif"
              width={300}
              height={300}
            />
          </div>
        </section>
        <div className="flex  mt-[26px] gap-[13px] lg:mb-[196px] mb-12">
          <Button
            type="submit"
            colorScheme={"primary"}
            disabled={creatingResume}
            loading = {creatingResume}
          >
            Go to studio
          </Button>
        </div>
      </form>
    </section>
  );
};

export default TailorResumeBox;
