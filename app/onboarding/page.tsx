"use client";

import OnboardingLayout from "../layouts/OnboardingLayout";
import GetStarted from "@/app/components/onboarding/GetStarted";
import CareerForm from "../components/onboarding/CareerForm";
import NameForm from "../components/onboarding/NameForm";
import SalaryGoal from "../components/onboarding/SalaryGoal";

import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";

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

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  const [salary, setSalary] = useState(0);

  const handleSliderChange = (event) => {
    setSalary(event.target.value);
  };

  return (
    <OnboardingLayout>
      <SalaryGoal salary={salary} handleSliderChange={handleSliderChange} />
    </OnboardingLayout>
  );
}
