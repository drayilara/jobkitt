import PreviewToolbar from "@/app/components/resume-builder/studio/PreviewToolbar";

const PreviewWrapper = ({ children, handleToggleTemplatePane }) => {
  return (
    <>
      <div className="flex flex-col items-center px-[64px] max-sm:px-4 bg-jkitt-neutral-200">
        {/* this is the preview itself */}
        <PreviewToolbar handleToggleTemplatePane={handleToggleTemplatePane} />
        {children}
      </div>

      {/* pagination section here */}
    </>
  );
};

export default PreviewWrapper;
