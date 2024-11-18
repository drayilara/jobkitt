"use client";

import OnboardingLayout from "../layouts/OnboardingLayout";
import GetStarted from "@/app/components/onboarding/GetStarted";
import NameForm from "../components/onboarding/NameForm";
import SalaryGoal from "../components/onboarding/SalaryGoal";
import CareerStage from "../components/onboarding/CareerStage";
import { useForm, FormProvider } from "react-hook-form";
import { useState } from "react";
import WeeklyTarget from "../components/onboarding/WeeklyTarget";
import MoreAboutYou from "../components/onboarding/MoreAboutYou";
import WhatMatters from "../components/onboarding/WhatMatters";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useUser from "@/app/hooks/useUser";
import toast from "react-hot-toast";
import { firestore } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import useNavigation from "@/app/hooks/useNavigation";
import {useSpinner} from "@/app/context/SpinnerContext";

const schema = z.object({
  firstName: z.string().min(2, { message: "Please complete your first name" }),
  lastName: z.string().min(2, { message: "Please complete your last name" }),
});

export default function Onboarding() {
  const methods = useForm({
    resolver: zodResolver(schema),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = methods;

  const [salary, setSalary] = useState(10000);
  const { user, loading, error } = useUser();
  const [selectedLevel, setSelectedLevel] = useState("Intermediate");
  const [weeklyTarget, setWeeklyTarget] = useState({
    title: "Active seeker",
    value: 30,
  });
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");
  const [selectedJobType, setSelectedJobType] = useState<string>("");
  const [selectedJobLocation, setSelectedJobLocation] = useState<string>("");
  const [skills, setSkills] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<string>("getStarted");
  const navigateTo = useNavigation();
  const {showSpinner, hideSpinner} = useSpinner();

  const handleSliderChange = (event) => {
    const value = Number(event.target.value);
    setSalary(value);
  };

  const onSubmit = async (data) => {
      showSpinner();
    try {
      const payload = {
        ...data,
        salary,
        skills,
        preferredLocation: selectedJobLocation,
        jobType: selectedJobType,
        industry: selectedIndustry,
        weeklyTarget: weeklyTarget,
        careerStage: selectedLevel,
      };

      const docRef = doc(firestore, "users", user.uid);

      await updateDoc(docRef, {
        onboarding: payload
      });

      navigateTo("/dashboard");

    } catch (error) {
      console.log("error storing onboarding data: ", error);
      toast.error("There was a problem storing your data, please try again");
    } finally {
      hideSpinner()
    }
  };

  const handleIndustryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedIndustry(event.target.value);
  };

  const handleJobTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedJobType(event.target.value);
  };

  const handleJobLocationChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedJobLocation(event.target.value);
  };

  const steps = [
    "nameForm",
    "salaryGoal",
    "weeklyTarget",
    "CareerStage",
    "moreAboutYou",
    "whatMatters",
  ];

  const currentIndex = steps.indexOf(currentStep);
  const totalSteps = steps.length;

  const validateNameAndContinue = async () => {
    const isValid = await trigger(["firstName", "lastName"]);
    if (isValid) {
      onContinue();
    }
  };

  const onContinue = () => {
    if (currentIndex < totalSteps - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const renderComponent = () => {
    switch (currentStep) {
      case "getStarted":
        return <GetStarted onStart={() => setCurrentStep(steps[0])} />;
      case "nameForm":
        return (
          <NameForm
            register={register}
            errors={errors}
            onContinue={validateNameAndContinue}
          />
        );
      case "salaryGoal":
        return (
          <SalaryGoal
            salary={salary}
            handleSliderChange={handleSliderChange}
            onContinue={onContinue}
          />
        );
      case "weeklyTarget":
        return (
          <WeeklyTarget
            weeklyTarget={weeklyTarget}
            setWeeklyTarget={setWeeklyTarget}
            onContinue={onContinue}
          />
        );
      case "CareerStage":
        return (
          <CareerStage
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
            onContinue={onContinue}
          />
        );
      case "moreAboutYou":
        return (
          <MoreAboutYou
            selectedIndustry={selectedIndustry}
            handleIndustryChange={handleIndustryChange}
            handleJobTypeChange={handleJobTypeChange}
            selectedJobType={selectedJobType}
            selectedJobLocation={selectedJobLocation}
            handleJobLocationChange={handleJobLocationChange}
            skills={skills}
            setSkills={setSkills}
            onContinue={onContinue}
          />
        );
      case "whatMatters":
        return <WhatMatters register={register} errors={errors} />;
      default:
        return <GetStarted onStart={() => setCurrentStep(steps[0])} />;
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <OnboardingLayout
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          currentIndex={currentIndex}
          totalSteps={totalSteps}
          steps={steps}
        >
          {renderComponent()}
        </OnboardingLayout>
      </form>
    </FormProvider>
  );
}
