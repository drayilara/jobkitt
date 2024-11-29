"use client"
/* @ts-nocheck */
import StudioWrapper from "@/app/components/resume-builder/studio/Wrapper";
import Header from "@/app/components/resume-builder/studio/Header";
import FormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/FormPreviewAndTemplateWrapper";
import MobileFormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/mobile/MobileFormPreviewAndTemplateWrapper";
import FormPaneWrapper from "@/app/components/resume-builder/studio/FormPaneWrapper";
import TemplatePaneWrapper from "@/app/components/resume-builder/studio/TemplatePaneWrapper";
import PreviewWrapper from "@/app/components/resume-builder/studio/PreviewWrapper";
import useIsMobile from "@/app/hooks/useIsMobile";
import TabDownloadTailorToolbar from "@/app/components/resume-builder/studio/mobile/TabDownloadTailorToolbar";


const ResumeStudio = () => {
  const isMobile = useIsMobile();

  return (
    <StudioWrapper>
      <Header />

      {
        isMobile && (
            <MobileFormPreviewAndTemplateWrapper>
              <TabDownloadTailorToolbar />
            </MobileFormPreviewAndTemplateWrapper>
        )
      }

      
      {
        !isMobile && (
            <FormPreviewAndTemplateWrapper>
              <FormPaneWrapper>
                <p>hello</p>
              </FormPaneWrapper>

              <PreviewWrapper>
                <p></p>
              </PreviewWrapper>

              <TemplatePaneWrapper>
                <p>hello</p>
              </TemplatePaneWrapper>
            </FormPreviewAndTemplateWrapper>
        )
      }
      
    </StudioWrapper>
  );
};

export default ResumeStudio;
