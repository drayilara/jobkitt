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
import Wrapper from "@/app/components/resume-builder/studio/templates/Classic/Wrapper";
import HeroSection from "@/app/components/resume-builder/studio/templates/Classic/Hero";
import ProfessionalSummary from "@/app/components/resume-builder/studio/templates/Classic/Summary";

const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] =
    useState(false); /* move this state and its modifiers to context later */

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates);
  };

  return (
    <StudioWrapper>
      <Header />
      {isMobile && (
        <MobileFormPreviewAndTemplateWrapper>
          <TemplateSelectionSection />
          <TabDownloadTailorToolbar />
        </MobileFormPreviewAndTemplateWrapper>
      )}

      {!isMobile && (
        <FormPreviewAndTemplateWrapper showTemplates={showTemplates}>
          <FormPaneWrapper>
            <FormSectionWrapper />
          </FormPaneWrapper>

          <PreviewWrapper handleToggleTemplatePane={handleToggleTemplatePane}>
            <Wrapper>
              <HeroSection />
              <ProfessionalSummary />
            </Wrapper>
          </PreviewWrapper>

          {showTemplates && (
            <TemplatePaneWrapper>
              <TemplateSelectionSection />
            </TemplatePaneWrapper>
          )}
        </FormPreviewAndTemplateWrapper>
      )}
    </StudioWrapper>
  );
};

export default ResumeStudio;
