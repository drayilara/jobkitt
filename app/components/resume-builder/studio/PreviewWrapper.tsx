import PreviewToolbar from "@/app/components/resume-builder/studio/PreviewToolbar";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import templates from "@/app/lib/templates";

const PreviewWrapper = ({ handleToggleTemplatePane, showTemplates }) => {
  const { template, setResume, form } = useResumeBuilder();
  const isMobile = useIsMobile();

  console.log("template: ", template);

  return (
    <>
      <div
        className={`flex flex-col items-center  max-sm:px-0 bg-jkitt-neutral-200 ${
          isMobile
            ? "max-w-full overflow-y-scroll md:min-h-[290px] min-h-[230px]"
            : "px-[64px] min-w-[630px]"
        }`}
      >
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
      </div>
    </>
  );
};

export default PreviewWrapper;
