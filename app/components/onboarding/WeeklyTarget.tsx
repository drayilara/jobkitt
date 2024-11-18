import React from "react";
import Card from "./Card";
import Button from "../shared/Button";

const WeeklyTarget = ({ weeklyTarget, setWeeklyTarget, onContinue }) => {
  const levels = [
    {
      title: "Just chilling",
      description: "I am casually searching, about 10 applications per week",
      value: 10,
      icon:
        weeklyTarget.title === "Just chilling"
          ? "/assets/icons/smiley_face_light.svg"
          : "/assets/icons/smiley_face_dark.svg",
    },
    {
      title: "Active seeker",
      description:
        "Actively be on the lookout for jobs with 10 - 35 job applications a week.",
      value: 30,
      icon:
        weeklyTarget.title === "Active seeker"
          ? "/assets/icons/badge_light.svg"
          : "/assets/icons/badge_dark.svg",
    },
    {
      title: "Super surfer",
      description:
        "Apply for alot of jobs with more than > 40 job applications in a week.",
        value: 40,
      icon:
        weeklyTarget.title === "Super surfer"
          ? "/assets/icons/suitcase_light.svg"
          : "/assets/icons/suitcase_dark.svg",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          What is your weekly job target?
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          Tell us how many jobs are you seeking to apply to, in a week.
        </p>
      </div>
      <div className="flex justify-center items-baseline gap-[16px] w-[60%] overflow-scroll md:overflow-visible pb-2">
        {levels.map((level) => (
          <Card
            key={level.title}
            title={level.title}
            description={level.description}
            iconSrc={level.icon}
            selected={weeklyTarget.title === level.title}
            onClick={() => setWeeklyTarget({
              title: level.title,
              value: level.value
            })}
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

export default WeeklyTarget;
