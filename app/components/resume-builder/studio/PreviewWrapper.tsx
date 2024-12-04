import PreviewToolbar from "@/app/components/resume-builder/studio/PreviewToolbar"

const PreviewWrapper = ({ children, handleToggleTemplatePane }) => {
  return (
    <>
    
    <div className="flex flex-col relative items-center max-h-full overflow-scroll gap-4 overflow-scroll"> {/* this is the preview itself */}
      <PreviewToolbar handleToggleTemplatePane={handleToggleTemplatePane}/>
      {children}
    </div>

    {/* pagination section here */}
    </>
  );
};

export default PreviewWrapper;
