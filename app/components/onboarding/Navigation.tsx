import React from "react";
import ArrowButton from "./ArrowButton";

const Navigation = ({
  currentStep,
  setCurrentStep,
  currentIndex,
  totalSteps,
  steps,
}) => {
  const handlePrevClick = () => {
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleNextClick = () => {
    if (currentIndex < totalSteps - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  return (
    <div className="flex justify-center items-center md:gap-[128px] gap-[50px]">
      <ArrowButton
        direction="left"
        isActive={currentIndex > 0}
        onClick={handlePrevClick}
      />
      <span>{`Step ${currentIndex + 1} of ${totalSteps}`}</span>
      <ArrowButton
        direction="right"
        isActive={currentIndex > 1 && currentIndex < totalSteps - 1}
        onClick={handleNextClick}
      />
    </div>
  );
};

export default Navigation;
