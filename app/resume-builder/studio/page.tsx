"use client";
import { useState, useEffect, Suspense } from "react";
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
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import {useGlobalContext} from "@/app/context/GlobalContext"
import PricingModal from "@/app/components/shared/PricingConversion";

const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates);
  };

  const {openPricingModal, setOpenPricingModal} = useGlobalContext();

  const handleClosePricingModal = () => {
      setOpenPricingModal(false)
  }

  useEffect(() => {
    const resumeId = searchParams.get("resumeId");

    if (!resumeId) {
      router.push("/resume-builder/dashboard");
    }
  }, [router]);



  return (
    <Suspense>
      <PricingModal
        open={openPricingModal}
        handleClose={handleClosePricingModal}
        />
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
    </Suspense>
  );
};

export default ResumeStudio;
