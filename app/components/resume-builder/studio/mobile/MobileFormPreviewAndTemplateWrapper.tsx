import { useState } from "react";
import TemplateSelectionSection from "../TemplateSelectionSection";
import TabDownloadTailorToolbar from "./TabDownloadTailorToolbar";
import FormSectionWrapper from "../form-section/FormSectionWrapper";
import PreviewWrapper from "../PreviewWrapper";

const MobileFormPreviewAndTemplateWrapper = () => {
  const [studioDisplay, setStudioDisplay] = useState("templateSection");
  const [showPreview, setShowPreview] = useState(false);
  return (
    <div className="flex flex-col items-center  bg-jkitt-neutral-50  h-[calc(100%-75px)] overscroll-x-contain overflow-y-auto">
      {studioDisplay === "formSection" &&
        (showPreview ? (
          <PreviewWrapper
            handleToggleTemplatePane={() => {}}
            showTemplates={undefined}
          />
        ) : (
          <FormSectionWrapper setShowPreview={setShowPreview} />
        ))}
      {studioDisplay === "templateSection" && (
        <TemplateSelectionSection
          setStudioDisplay={setStudioDisplay}
          setShowPreview={setShowPreview}
        />
      )}
      <TabDownloadTailorToolbar
        setStudioDisplay={setStudioDisplay}
        studioDisplay={studioDisplay}
        setShowPreview={setShowPreview}
        showPreview={showPreview}
      />
    </div>
  );
};

export default MobileFormPreviewAndTemplateWrapper;
