import PreStudioModalLayout from "@/app/components/resume-builder/dashboard/PreStudioModalLayout";
import {ResumeBuilderProvider, useResumeBuilder} from "@/app/context/ResumeBuilderContext";

const page = () => {
  return (
    <main>
      <ResumeBuilderProvider>
      <PreStudioModalLayout />
      </ResumeBuilderProvider>
    </main>
  );
};

export default page;
