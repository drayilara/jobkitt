"use client";
/* @ts-nocheck */
import { useState, useEffect } from "react";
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
import ClassicResume from "@/app/components/resume-builder/studio/templates/Classic/ClassicResume";
import {
  ResumeBuilderProvider,
  useResumeBuilder,
} from "@/app/context/ResumeBuilderContext";
import ClassicCustomizableResume from "@/app/components/resume-builder/studio/templates/ClassicCustomizable/ClassicCustomizableResume";
import templates from "@/app/lib/templates";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates);
  };

  useEffect(() => {
    const resumeId = searchParams.get("resumeId");

    if (!resumeId) {
      router.push("/resume-builder/dashboard");
    }
  }, [router]);

  return (
    <StudioWrapper>
      <Header />
      {isMobile && <MobileFormPreviewAndTemplateWrapper />}

      {!isMobile && (
        <FormPreviewAndTemplateWrapper showTemplates={showTemplates}>
          <FormPaneWrapper>
            <FormSectionWrapper />
          </FormPaneWrapper>

          <PreviewWrapper handleToggleTemplatePane={handleToggleTemplatePane} />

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
