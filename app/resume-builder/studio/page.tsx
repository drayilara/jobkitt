/* @ts-nocheck */
import StudioWrapper from "@/app/components/resume-builder/studio/Wrapper";
import Header from "@/app/components/resume-builder/studio/Header";
import FormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/FormPreviewAndTemplateWrapper";
import FormPaneWrapper from "@/app/components/resume-builder/studio/FormPaneWrapper";
import TemplatePaneWrapper from "@/app/components/resume-builder/studio/TemplatePaneWrapper";
import PreviewWrapper from "@/app/components/resume-builder/studio/PreviewWrapper";
import FormSectionWrapper from "@/app/components/resume-builder/studio/form-section/FormSectionWrapper";

const ResumeStudio = () => {
  return (
    <StudioWrapper>
      <Header />
      <FormPreviewAndTemplateWrapper>
        <FormPaneWrapper>
          <FormSectionWrapper />
        </FormPaneWrapper>

        <PreviewWrapper>
          <p></p>
        </PreviewWrapper>

        <TemplatePaneWrapper>
          <p>hello</p>
        </TemplatePaneWrapper>
      </FormPreviewAndTemplateWrapper>
    </StudioWrapper>
  );
};

export default ResumeStudio;
