import React, { useState } from "react";
import PurpleProfileAvatar from "@/app/components/icons/PurpleProfileAvatar";
import ButtonWithoutTransition from "@/app/components/shared/ButtonWithoutTransition";
import InputField from "@/app/components/shared/InputField";
import SelectInput from "@/app/components/shared/SelectInput";
import ScrollableTagInput from "../shared/ScrollableTagInput";

export const personalInformationFields = [
  {
    label: "First Name",
    name: "firstName",
    placeholder: "e.g. Clifford",
    type: "text",
  },
  {
    label: "Last Name",
    name: "lastName",
    placeholder: "e.g. Elega",
    type: "text",
  },
  {
    label: "Phone Number",
    name: "phoneNumber",
    placeholder: "+234 902 1169 788",
    type: "text",
  },
  {
    label: "Email Address",
    name: "emailAddress",
    placeholder: "e.g. cliffordelga@jobkitt.co",
    type: "text",
  },
];

const careerSelectFields = [
  {
    label: "Industry",
    name: "industry",
    placeholder: "e.g. Technology",
    options: [
      { label: "Technology", value: "technology" },
      { label: "Finance", value: "finance" },
      { label: "Healthcare", value: "healthcare" },
      { label: "Education", value: "education" },
    ],
  },
  {
    label: "Educational Level",
    name: "educationLevel",
    placeholder: "e.g. Diploma",
    options: [
      { label: "High School", value: "highSchool" },
      { label: "Diploma", value: "diploma" },
      { label: "Bachelor's", value: "bachelor" },
      { label: "Master's", value: "master" },
    ],
  },
  {
    label: "Career Stage",
    name: "careerStage",
    placeholder: "Beginner",
    options: [
      { label: "Beginner", value: "beginner" },
      { label: "Intermediate", value: "intermediate" },
      { label: "Expert", value: "expert" },
    ],
  },
];

const goalOptions = [
  {
    label: "Salary Goal",
    name: "salaryGoal",
    placeholder: "> $1000",
    options: [
      { label: "> $500", value: "500" },
      { label: "> $1000", value: "1000" },
      { label: "> $2000", value: "2000" },
      { label: "> $5000", value: "5000" },
    ],
  },
  {
    label: "Preferred Job Type",
    name: "preferredJobType",
    placeholder: "Add job type",
    options: [],
  },
  {
    label: "Preferred Job Mode",
    name: "preferredJobMode",
    placeholder: "Remote",
    options: [
      { label: "Remote", value: "remote" },
      { label: "On-site", value: "onSite" },
      { label: "Hybrid", value: "hybrid" },
    ],
  },
  {
    label: "Weekly Job Target",
    name: "weeklyJobTarget",
    placeholder: "Passive Seeker (5 - 10 per week)",
    options: [
      { label: "Passive Seeker (5 - 10 per week)", value: "passiveSeeker" },
      { label: "Active Seeker (10 - 20 per week)", value: "activeSeeker" },
      { label: "Aggressive Seeker (20+ per week)", value: "aggressiveSeeker" },
    ],
  },
];

const AccountTab = () => {
  const [career, setCareer] = useState({
    industry: "",
    educationLevel: "",
    careerStage: "",
  });

  const [goals, setGoals] = useState({
    salaryGoal: "",
    preferredJobType: "",
    preferredJobMode: "",
    weeklyJobTarget: "",
  });

  const [preferredJobTypes, setPreferredJobTypes] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);

  const handleCareerSelectChange = (event) => {
    const { name, value } = event.target;
    setCareer((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGoalsChange = (event) => {
    const { name, value } = event.target;
    setGoals((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="w-full">
      {/* Top section */}
      <h1 className="text-[25px] font-[600] text-jkitt-dark-500 mb-[32px]">
        Account
      </h1>
      <div className="flex items-center gap-[24px]">
        <div className="w-[72px] h-[72px]">
          <PurpleProfileAvatar width={72} height={72} />
        </div>
        <div>
          <ButtonWithoutTransition colorScheme="light">
            Upload Photo
          </ButtonWithoutTransition>
          <p className="text-jkitt-dark-200 text-[12px] font-[500] mt-[8px]">
            At least 256 x 256px JPG or PNG
          </p>
        </div>
      </div>

      {/* Forms */}

      <form className="w-full space-y-[48px]">
        {/* personal information */}
        <div>
          <h2 className="font-[600] text-[16px] text-jkitt-dark-500 mt-[48px]">
            Personal Information
          </h2>
          <div className="grid grid-cols-2 gap-[24px] mt-[48px]">
            {personalInformationFields.map(
              ({ name, label, placeholder, type }) => (
                <InputField
                  key={name}
                  label={label}
                  name={name}
                  type={type}
                  place_holder={placeholder}
                />
              )
            )}
          </div>
        </div>

        {/* career information */}
        <div>
          <h2 className="font-[600] text-[16px] text-jkitt-dark-500 mt-[48px]">
            Your Career
          </h2>
          <div className="grid grid-cols-2 gap-[24px] mt-[48px]">
            {careerSelectFields.map(({ name, label, placeholder, options }) => (
              <SelectInput
                key={name}
                label={label}
                name={name}
                options={options}
                placeholder={placeholder}
                value={career[name]}
                onChange={handleCareerSelectChange}
              />
            ))}
            <ScrollableTagInput
              tags={skills}
              setTags={setSkills}
              label="Skills"
              placeholder="Add skills"
            />
          </div>
        </div>

        {/* goals information */}
        <div>
          <h2 className="font-[600] text-[16px] text-jkitt-dark-500 mt-[48px]">
            Your Goals
          </h2>
          <div className="grid grid-cols-2 gap-[24px] mt-[48px]">
            {goalOptions.map((field, index) => {
              if (field.name === "preferredJobType") {
                return (
                  <div key={index}>
                    <ScrollableTagInput
                      tags={preferredJobTypes}
                      setTags={setPreferredJobTypes}
                      label={field.label}
                      placeholder={field.placeholder}
                    />
                  </div>
                );
              }
              return (
                <SelectInput
                  key={index}
                  label={field.label}
                  name={field.name}
                  options={field.options}
                  placeholder={field.placeholder}
                  value={goals[field.name]}
                  onChange={handleGoalsChange}
                />
              );
            })}
          </div>
        </div>

        {/* buttons */}
          
          <div className="flex items-center justify-end gap-[8px] w-[40%] ml-auto">
            <ButtonWithoutTransition colorScheme="light" children="Cancel"/>
            <ButtonWithoutTransition colorScheme="primary" children="Save changes"/>
          </div>
      </form>
    </div>
  );
};

export default AccountTab;
