import { useState } from "react";
import TemplateSelectionSection from "../TemplateSelectionSection";
import TabDownloadTailorToolbar from "./TabDownloadTailorToolbar";
import FormSectionWrapper from "../form-section/FormSectionWrapper";
import PreviewWrapper from "../PreviewWrapper";

const MobileFormPreviewAndTemplateWrapper = () => {
  const [studioDisplay, setStudioDisplay] = useState("templateSection");
  const [showPreview, setShowPreview] = useState(false);
  return (
    <div className="flex flex-col items-center gap-[20px] bg-jkitt-neutral-50 p-[16px] h-[85%] overscroll-x-contain">
      {studioDisplay === "formSection" &&
        (showPreview ? (
          <PreviewWrapper
            handleToggleTemplatePane={() => {}}
            showTemplates={undefined}
          />
        ) : (
          <FormSectionWrapper setShowPreview={setShowPreview} />
        ))}
      {studioDisplay === "templateSection" && <TemplateSelectionSection />}
      <TabDownloadTailorToolbar
        setStudioDisplay={setStudioDisplay}
        studioDisplay={studioDisplay}
        setShowPreview={setShowPreview}
      />
    </div>
  );
};

export default MobileFormPreviewAndTemplateWrapper;
