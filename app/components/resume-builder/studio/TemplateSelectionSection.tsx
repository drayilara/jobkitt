import TemplateCard from "@/app/components/resume-builder/studio/TemplateCard";
import templates from "@/app/lib/templates";

const TemplateSelectionSection = ({
  setStudioDisplay = null,
  setShowPreview = null,
}) => {
  return (
    <>
      <h3 className="text-jkitt-dark-500 text-[14px] font-[500] mb-[16px] max-[1300px]:mt-[16px]">
        All Templates
      </h3>
      <div className="templates-list flex flex-col items-center gap-[40px] overflow-y-scroll max-[1300px]:px-[16px]">
        {templates.map((template, index) => (
          <TemplateCard
            key={index}
            template={template}
            setStudioDisplay={setStudioDisplay}
            setShowPreview={setShowPreview}
          />
        ))}
      </div>
    </>
  );
};

export default TemplateSelectionSection;
