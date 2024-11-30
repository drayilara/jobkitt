"use client"
/* @ts-nocheck */
import {useState} from "react";
import StudioWrapper from "@/app/components/resume-builder/studio/Wrapper";
import Header from "@/app/components/resume-builder/studio/Header";
import FormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/FormPreviewAndTemplateWrapper";
import MobileFormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/mobile/MobileFormPreviewAndTemplateWrapper";
import FormPaneWrapper from "@/app/components/resume-builder/studio/FormPaneWrapper";
import TemplatePaneWrapper from "@/app/components/resume-builder/studio/TemplatePaneWrapper";
import PreviewWrapper from "@/app/components/resume-builder/studio/PreviewWrapper";
import useIsMobile from "@/app/hooks/useIsMobile";
import TabDownloadTailorToolbar from "@/app/components/resume-builder/studio/mobile/TabDownloadTailorToolbar";
import TemplateSelectionSection from "@/app/components/resume-builder/studio/TemplateSelectionSection"


const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] = useState(false) /* move this state and its modifiers to context later */

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates)
  }

  return (
    <StudioWrapper>
      <Header />

      {
        isMobile && (
            <MobileFormPreviewAndTemplateWrapper>
              <TemplateSelectionSection />
              <TabDownloadTailorToolbar />
            </MobileFormPreviewAndTemplateWrapper>
        )
      }

      
      {
        !isMobile && (
            <FormPreviewAndTemplateWrapper showTemplates={showTemplates}>
              <FormPaneWrapper>
                <p>hello</p>
              </FormPaneWrapper>

              <PreviewWrapper handleToggleTemplatePane={handleToggleTemplatePane}>
                <p></p>
              </PreviewWrapper>

              {showTemplates && (
                <TemplatePaneWrapper>
                  <TemplateSelectionSection />
                </TemplatePaneWrapper>
              )   
              }
            </FormPreviewAndTemplateWrapper>
        )
      }
      
    </StudioWrapper>
  );
};

export default ResumeStudio;
