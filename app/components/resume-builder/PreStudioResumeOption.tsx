import { useState } from "react";
import SmallGlodeIcon from "../icons/SmallGlodeIcon";
import UploadResumeIcon from "../icons/UploadResumeIcon";
import ResumeOptionCard from "./ResumeOptionCard";

const PreStudioResumeOption = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="text-center">
      <h2 className="text-[25px] text-jkitt-dark-500 font-semibold">
        Start Building Your Perfect Resume
      </h2>
      <p className="text-jkitt-dark-300 font-medium mt-1">
        Choose how you’d like to begin: build from scratch or{" "}
        <br className="max-sm:hidden" /> upload an existing resume for quick
        editing.
      </p>
      <div className="mt-[61px] flex justify-between max-md:flex-col gap-6 w-full">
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
          onClick={() => console.log(`Selected option: ${activeCard}`)}
          className="px-4 py-2 bg-jkitt-purple-500 text-white rounded-xl mt-8 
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
