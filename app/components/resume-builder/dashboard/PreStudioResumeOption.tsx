import { useState } from "react";
import UploadResumeIcon from "../../icons/UploadResumeIcon";
import ResumeOptionCard from "./ResumeOptionCard";
import DocumentWithPlusIcon from "../../shared/DocumentWithPlusIcon";
import Button from "../../shared/Button";

const PreStudioResumeOption = ({ setActiveModal }) => {
  const [activeCard, setActiveCard] = useState(null);
  const changeModal = () => {
    if (activeCard === "build") {
      console.log("navigate to build modal");
    } else if (activeCard === "upload") {
      setActiveModal("uploadResume");
    }
  };

  return (
    <section className="text-center lg:mt-[100px] mt-16 px-[78px] max-sm:px-5 max-xsm:px-3">
      <h2 className="text-[25px] text-jkitt-dark-500 font-semibold leading-[120%]">
        Start Building Your Perfect Resume
      </h2>
      <p className="text-jkitt-dark-300 font-medium mt-1 text-base">
        Choose how you’d like to begin, build from scratch or{" "}
        <br className="max-sm:hidden" /> upload an existing resume for quick
        editing.
      </p>
      <div className="sm:mt-[61px] mt-12 flex justify-between max-lg:flex-col gap-[52px] w-full">
        <ResumeOptionCard
          icon={<DocumentWithPlusIcon />}
          title={"Build From Scratch"}
          description={"Create your own resume using our studio platform."}
          isActive={activeCard === "build"}
          setActive={() => setActiveCard("build")}
        />
        <ResumeOptionCard
          icon={<UploadResumeIcon />}
          title={"Upload Your Existing Resume"}
          description={
            "Easily enhance and personalize your resume by uploading it to our platform."
          }
          isActive={activeCard === "upload"}
          setActive={() => setActiveCard("upload")}
        />
      </div>
      <div className="flex justify-end lg:mt-[60px] lg:mb-[76px] my-10 ">
        <Button
          type="button"
          colorScheme={!activeCard ? "disabled" : "primary"}
          onClick={changeModal}
          disabled={!activeCard}
        >
          Next
        </Button>
      </div>
    </section>
  );
};

export default PreStudioResumeOption;
