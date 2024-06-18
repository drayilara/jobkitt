import React from "react";
import Button from "../shared/Button";
import SelectInput from "../shared/SelectInput";
import TagInput from "./TagInput";

const MoreAboutYou = ({
  selectedIndustry,
  handleIndustryChange,
  selectedJobType,
  handleJobTypeChange,
  selectedJobLocation,
  handleJobLocationChange,
  skills,
  setSkills,
  onContinue
}) => {
  const industries = [
    { value: "agriculture", label: "Agriculture" },
    { value: "arts_entertainment", label: "Arts & Entertainment" },
    { value: "construction", label: "Construction" },
    { value: "education", label: "Education" },
    { value: "energy", label: "Energy" },
    { value: "finance", label: "Finance" },
    { value: "healthcare", label: "Healthcare" },
    { value: "hospitality", label: "Hospitality" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "public_administration", label: "Public Administration" },
    { value: "real_estate", label: "Real Estate" },
    { value: "retail", label: "Retail" },
    { value: "technology", label: "Technology" },
    { value: "transportation", label: "Transportation" },
    { value: "others", label: "Others" },
  ];

  const jobTypes = [
    { value: "full_time", label: "Full Time" },
    { value: "part_time", label: "Part Time" },
    { value: "contract", label: "Contract" },
    { value: "internship", label: "Internship" },
    { value: "temporary", label: "Temporary" },
    { value: "freelance", label: "Freelance" },
    { value: "seasonal", label: "Seasonal" },
  ];

  const jobLocations = [
    { value: "remote", label: "Remote" },
    { value: "hybrid", label: "Hybrid" },
    { value: "onsite", label: "Onsite" },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0 pt-3">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          A bit about more about your career
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          Tell us about your professional details.
        </p>
      </div>
      <div className="space-y-[24px] w-[60%]">
        <SelectInput
          label="Industry"
          options={industries}
          placeholder="e.g. technology"
          onChange={handleIndustryChange}
          value={selectedIndustry}
        />

        <SelectInput
          label="Prefered job type"
          options={jobTypes}
          placeholder="e.g. full time"
          onChange={handleJobTypeChange}
          value={selectedJobType}
        />

        <SelectInput
          label="Prefered job location"
          options={jobLocations}
          placeholder="e.g. Remote"
          onChange={handleJobLocationChange}
          value={selectedJobLocation}
        />

        <TagInput skills={skills} setSkills={setSkills} />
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

export default MoreAboutYou;
