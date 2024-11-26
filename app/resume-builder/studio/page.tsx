/* @ts-nocheck */
import StudioWrapper from "@/app/components/resume-builder/studio/Wrapper";
import Header from "@/app/components/resume-builder/studio/Header";
import FormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/FormPreviewAndTemplateWrapper";
import FormPaneWrapper from "@/app/components/resume-builder/studio/FormPaneWrapper";
import TemplatePaneWrapper from "@/app/components/resume-builder/studio/TemplatePaneWrapper";
import PreviewWrapper from "@/app/components/resume-builder/studio/PreviewWrapper";

const ResumeStudio = () => {
  return (
    <StudioWrapper>
      <Header />
      <FormPreviewAndTemplateWrapper>
        <FormPaneWrapper>
          <p>hello</p>
        </FormPaneWrapper>

        <PreviewWrapper>
          <p>hello</p>
        </PreviewWrapper>

        <TemplatePaneWrapper>
          <p>hello</p>
        </TemplatePaneWrapper>
      </FormPreviewAndTemplateWrapper>
    </StudioWrapper>
  );
};

export default ResumeStudio;
