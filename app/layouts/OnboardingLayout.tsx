"use client";

import React from "react";
import Header from "../components/onboarding/Header";
import Footer from "../components/onboarding/Footer";
import Navigation from "../components/onboarding/Navigation";
import ContentWrapper from "../components/onboarding/ContentWrapper";

const OnboardingLayout = ({
  children,
  currentStep,
  setCurrentStep,
  currentIndex,
  totalSteps,
  steps,
}) => {
  return (
    <div className="max-h-screen h-[82vh] px-32 bg-white max-[750px]:px-[16px]">
      <Header />
      <div className="flex flex-col justify-between h-full">
        {currentStep !== "getStarted" && (
          <Navigation
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            currentIndex={currentIndex}
            totalSteps={totalSteps}
            steps={steps}
          />
        )}
        <ContentWrapper>{children}</ContentWrapper>
        <Footer />
      </div>
    </div>
  );
};

export default OnboardingLayout;
