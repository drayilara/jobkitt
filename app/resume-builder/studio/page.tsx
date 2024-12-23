"use client";
/* @ts-nocheck */
import { useState } from "react";
import StudioWrapper from "@/app/components/resume-builder/studio/Wrapper";
import Header from "@/app/components/resume-builder/studio/Header";
import FormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/FormPreviewAndTemplateWrapper";
import MobileFormPreviewAndTemplateWrapper from "@/app/components/resume-builder/studio/mobile/MobileFormPreviewAndTemplateWrapper";
import FormPaneWrapper from "@/app/components/resume-builder/studio/FormPaneWrapper";
import TemplatePaneWrapper from "@/app/components/resume-builder/studio/TemplatePaneWrapper";
import PreviewWrapper from "@/app/components/resume-builder/studio/PreviewWrapper";
import FormSectionWrapper from "@/app/components/resume-builder/studio/form-section/FormSectionWrapper";
import useIsMobile from "@/app/hooks/useIsMobile";
import TabDownloadTailorToolbar from "@/app/components/resume-builder/studio/mobile/TabDownloadTailorToolbar";
import TemplateSelectionSection from "@/app/components/resume-builder/studio/TemplateSelectionSection";
import {
  ResumeBuilderProvider,
  useResumeBuilder,
} from "@/app/context/ResumeBuilderContext";

const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] =
    useState(false); /* move this state and its modifiers to context later */

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates);
  };

  return (
    <ResumeBuilderProvider>
      <StudioWrapper>
        <Header />
        {isMobile && <MobileFormPreviewAndTemplateWrapper />}

        {!isMobile && (
          <FormPreviewAndTemplateWrapper>
            {showTemplates === false && (
              <FormPaneWrapper showTemplates={showTemplates}>
                <FormSectionWrapper />
              </FormPaneWrapper>
            )}

            {showTemplates === true && (
              <TemplatePaneWrapper showTemplates={showTemplates}>
                <TemplateSelectionSection />
              </TemplatePaneWrapper>
            )}
            <PreviewWrapper
              handleToggleTemplatePane={handleToggleTemplatePane}
              showTemplates={showTemplates}
            />
          </FormPreviewAndTemplateWrapper>
        )}
      </StudioWrapper>
    </ResumeBuilderProvider>
  );
};

export default ResumeStudio;
