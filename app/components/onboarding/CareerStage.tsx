import React from "react";
import Card from "./Card";
import Button from "../shared/Button";

const CareerStage = ({ selectedLevel, setSelectedLevel, onContinue }) => {
  const levels = [
    {
      title: "Beginner",
      description: "I just have basic knowledge with little skill expertise.",
      icon:
        selectedLevel === "Beginner"
          ? "/assets/icons/smiley_face_light.svg"
          : "/assets/icons/smiley_face_dark.svg",
    },
    {
      title: "Intermediate",
      description: "I have mid-level knowledge with moderate skill expertise.",
      icon:
        selectedLevel === "Intermediate"
          ? "/assets/icons/badge_light.svg"
          : "/assets/icons/badge_dark.svg",
    },
    {
      title: "Advanced",
      description:
        "I'm a professional with absolute knowledge and skill expertise.",
      icon:
        selectedLevel === "Advanced"
          ? "/assets/icons/suitcase_light.svg"
          : "/assets/icons/suitcase_dark.svg",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          What is your career stage?
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          How would you describe your current career stage?
        </p>
      </div>
      <div className="flex justify-center items-baseline gap-[16px] w-[60%] overflow-scroll md:overflow-visible pb-2">
        {levels.map((level) => (
          <Card
            key={level.title}
            title={level.title}
            description={level.description}
            iconSrc={level.icon}
            selected={selectedLevel === level.title}
            onClick={() => setSelectedLevel(level.title)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-[12px] w-[60%]">
        <Button type="button" colorScheme="gray" onClick={onContinue}>
          Next step
        </Button>
        <Button type="submit" colorScheme="light">
          Skip all steps
        </Button>
      </div>
    </div>
  );
};

export default CareerStage;
