"use client";

import OnboardingLayout from "../layouts/OnboardingLayout";
import GetStarted from "@/app/components/onboarding/GetStarted";
import CareerForm from "../components/onboarding/CareerForm";
import NameForm from "../components/onboarding/NameForm";
import SalaryGoal from "../components/onboarding/SalaryGoal";
import SkillLevelSelector from "../components/onboarding/SkillLevelSelector";
import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";
import WeeklyTarget from "../components/onboarding/WeeklyTarget";
import MoreAboutYou from "../components/onboarding/MoreAboutYou"

type FormValues = {
  firstName: string;
  lastName: string;
};

export default function Onboarding() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const [salary, setSalary] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState("Intermediate");
  const [weeklyTarget, setWeeklyTarget] = useState("Active seeker");
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedJobType, setSelectedJobType] = useState<string>("");
  const [selectedJobLocation, setSelectedJobLocation] = useState<string>('');
  /* @ts-ignore */
  const [skills, setSkills] = useState<string>([]);

  const handleSliderChange = (event) => {
    setSalary(event.target.value);
  };

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  const handleIndustryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedIndustry(event.target.value);
  };

   const handleJobTypeChange = (
     event: React.ChangeEvent<HTMLSelectElement>
   ) => {
     setSelectedJobType(event.target.value);
   };

    const handleJobLocationChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedJobLocation(event.target.value);
  };


  return (
    <OnboardingLayout>
      <MoreAboutYou
       selectedIndustry={selectedIndustry} 
       handleIndustryChange={handleIndustryChange} 
        handleJobTypeChange={handleJobTypeChange}
        selectedJobType={selectedJobType}
        selectedJobLocation={selectedJobLocation}
        handleJobLocationChange={handleJobLocationChange}
        skills={skills} 
        setSkills={setSkills}
      />
    </OnboardingLayout>
  );
}
