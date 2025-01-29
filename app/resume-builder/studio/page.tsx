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
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "@/app/context/GlobalContext";
import PricingModal from "@/app/components/shared/PricingConversion";
import {
  handleAutoSaveForm,
  fetchResumeData,
  updateResume,
} from "@/app/lib/db";
import toast from "react-hot-toast";
import templates from "@/app/lib/templates";
import useSaveResumePreview from "@/app/hooks/useSaveResumePreview";
import { createNewChat, updateChatMessages, fetchChatMessages, fetchUserChats, updateChatField } from "@/app/lib/db";


const ResumeStudio = () => {
  const isMobile = useIsMobile();
  const [showTemplates, setShowTemplates] = useState(false);
  const [isInitialFetchComplete, setIsInitialFetchComplete] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    form,
    setResumeSaveState,
    template,
    setTemplate,
    setToolbarProps,
    toolbarProps,
    jobDescription, 
    setJobDescription,
    setInTailorMode,
    storedResearch,
    setStoredResearch,
    generatedResearch,
    setGeneratedResearch
  } = useResumeBuilder();
   const { openPricingModal, setOpenPricingModal } = useGlobalContext();

  const resumeId = searchParams.get("resumeId");
  const chatId = searchParams.get("chatId");
  const { reset, getValues, watch, control } = form;
  useSaveResumePreview(resumeId, toolbarProps, control, template);

  const handleClosePricingModal = () => {
    setOpenPricingModal(false);
  };

  const handleToggleTemplatePane = () => {
    setShowTemplates(!showTemplates);
  };

  useEffect(() => {

    if (!resumeId) {
      router.push("/resume-builder/dashboard");
    }
  }, [router]);

  const onFormChange = () => {
    const allValues = getValues();
    handleAutoSaveForm(allValues, resumeId, setResumeSaveState);
  };

  useEffect(() => {
    const subscription = watch(onFormChange);
    return () => subscription.unsubscribe();
  }, [watch, getValues, resumeId]);

  useEffect(() => {
    const fetchAndResetForm = async () => {
      try {
        const resumeData = await fetchResumeData(resumeId, "resumeData");
        const storedResearchTxt = await fetchResumeData(resumeId, "research");
        const storedJobDescription = await fetchResumeData(resumeId, "jobDescription");
        const storedTailorMode = await fetchResumeData(resumeId, "tailorMode")
        console.log("stored descr: ", storedJobDescription);
        if (resumeData) {
          form.reset(resumeData);
        } 

        setJobDescription(storedJobDescription)
        if (storedResearchTxt) {
          setStoredResearch(storedResearchTxt);
        }
      } catch (error) {
        console.error("Error fetching or resetting form:", error);
        toast.error("There was an error loading your resume");
      }
    };

    fetchAndResetForm();
  }, [resumeId]);


  const findTemplateById = (templates, id) => {
    return templates.find((template) => template.id === id);
  };

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        console.log("fetching resume....");
        const defaultTemplateId = 1;
        const storedTemplate = await fetchResumeData(resumeId, "template");
        const storedToolbarProps = await fetchResumeData(
          resumeId,
          "toolbarProps"
        );
        console.log("stored template: ", storedTemplate);
        console.log("stored toolbar props: ", storedToolbarProps);
        const currentTemplateId = storedTemplate || defaultTemplateId;
        const templateObject = findTemplateById(templates, currentTemplateId);
        const { variants } = templateObject;
  
        const currentToolbarProps = storedToolbarProps || {
          font: "Roboto",
          lineHeight: "1.5",
          fontSize: 14,
          variant: variants[0].name,
        };
  
        setToolbarProps(currentToolbarProps);
        setTemplate(currentTemplateId);
        setIsInitialFetchComplete(true); // Mark fetch as complete
      } catch (error) {
        console.error("Error fetching template:", error);
      }
    };
  
    fetchTemplate();
  }, [resumeId]);
  
  useEffect(() => {
    if (!isInitialFetchComplete || !resumeId || !template || !toolbarProps) return;
  
    console.log("Selected template: ", template);
  
    const updateTemplate = async () => {
      try {
        if (template && toolbarProps) {
          await updateResume(resumeId, "template", template);
          await updateResume(resumeId, "toolbarProps", toolbarProps);
        }
      } catch (error) {
        console.error("Error updating template:", error);
      }
    };
  
    updateTemplate();
  }, [isInitialFetchComplete, resumeId, template, toolbarProps]);

  const extractRelevantMessageData = (messages) => {
  return messages.map(({ content, role }) => ({ content, role }));
};

    useEffect(() => {
    const fetchMessages = async () => {
      console.log("chatId: ", chatId)
        if (chatId) {
          try {
            const fetchedMessages = await fetchChatMessages(chatId);
            const relevantMessages = extractRelevantMessageData(fetchedMessages);
            console.log("fetched messages: ", fetchedMessages)
            const sendSummaryRequest = async () => {
                const response = await fetch('/api/research/summary', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({messages: relevantMessages}),
                });

                if (!response.ok) {
                  throw new Error('Failed to send summary request');
                }

              const {research} = await response.json();
              await updateResume(resumeId, "research", research)
              console.log("research: ", research)
              setGeneratedResearch(research);
            };

            await sendSummaryRequest();
          } catch (error) {
            console.error("Failed to fetch messages:", error);
          }
        }
      
    };

    fetchMessages();
  }, [chatId, searchParams]);

  return (
    <Suspense>
      <StudioWrapper>
        <PricingModal
        open={openPricingModal}
        handleClose={handleClosePricingModal}
      />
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
