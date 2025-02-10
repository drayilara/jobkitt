import PreviewToolbar from "@/app/components/resume-builder/studio/PreviewToolbar";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import templates from "@/app/lib/templates";

const PreviewWrapper = ({ handleToggleTemplatePane, showTemplates }) => {
  const { template, setResume, form } = useResumeBuilder();
  const isMobile = useIsMobile();

  console.log("template: ", template);

  return (
    <main
      className={`relative flex flex-col items-center  max-sm:px-0 bg-jkitt-neutral-200 overflow-y-scroll overflow-x-hidden   ${
        isMobile
          ? "max-w-full    h-[100%]  p-[16px]"
          : "px-[64px] min-w-[630px] pb-5 h-full"
      }`}
    >
      <div className={`flex flex-col relative`}>
        {/* this is the preview itself */}
        <PreviewToolbar
          handleToggleTemplatePane={handleToggleTemplatePane}
          showTemplates={showTemplates}
        />
        <div>
          {templates.map((t) =>
            t.id === template && t.MainComponent ? (
              <t.MainComponent key={t.id} />
            ) : null
          )}
        </div>

        {/* pagination section here */}
      </div>
    </main>
  );
};

export default PreviewWrapper;
