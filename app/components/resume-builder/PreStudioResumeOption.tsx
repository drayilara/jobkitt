import { useState } from "react";
import SmallGlodeIcon from "../icons/SmallGlodeIcon";
import UploadResumeIcon from "../icons/UploadResumeIcon";
import ResumeOptionCard from "./ResumeOptionCard";

const PreStudioResumeOption = ({ setActiveModal }) => {
  const [activeCard, setActiveCard] = useState(null);
  const changeModal = () => {
    if (activeCard === "build") {
      console.log("navigate to build modal");
    } else if (activeCard === "upload") {
      setActiveModal(1);
    }
  };

  return (
    <section className="text-center mt-[100px] px-[78px] max-sm:px-5">
      <h2 className="text-[25px] text-jkitt-dark-500 font-semibold leading-[120%]">
        Start Building Your Perfect Resume
      </h2>
      <p className="text-jkitt-dark-300 font-medium mt-1 text-base">
        Choose how you’d like to begin: build from scratch or{" "}
        <br className="max-sm:hidden" /> upload an existing resume for quick
        editing.
      </p>
      <div className="mt-[61px] flex justify-between max-lg:flex-col gap-[52px] w-full">
        <ResumeOptionCard
          icon={<SmallGlodeIcon />}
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
      <div className="flex justify-end">
        <button
          onClick={changeModal}
          className="px-4 py-2 bg-jkitt-purple-500 text-white text-sm font-medium rounded-xl mt-[60px] mb-[76px]
               disabled:bg-gray-300"
          disabled={!activeCard} // Disable button until a card is selected
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default PreStudioResumeOption;
