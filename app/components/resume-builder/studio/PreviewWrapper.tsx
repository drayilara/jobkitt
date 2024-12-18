import PreviewToolbar from "@/app/components/resume-builder/studio/PreviewToolbar";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import templates from "@/app/lib/templates";

const PreviewWrapper = ({ handleToggleTemplatePane }) => {
  const { template } = useResumeBuilder();

  return (
    <>
      <div className="flex flex-col items-center px-[64px] max-sm:px-4 bg-jkitt-neutral-200">
        {/* this is the preview itself */}
        <PreviewToolbar handleToggleTemplatePane={handleToggleTemplatePane} />
        {templates.map((t) =>
          t.id === template && t.MainComponent ? (
            <t.MainComponent key={t.id} />
          ) : null
        )}
      </div>

      {/* pagination section here */}
    </>
  );
};

export default PreviewWrapper;
