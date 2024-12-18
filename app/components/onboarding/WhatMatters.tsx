import React from "react";
import Button from "../shared/Button";
import TextAreaField from "../shared/TextAreaField";

const WhatMatters = ({register, errors}) => {

  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          What matters to you in a job
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          We care
        </p>
      </div>
      <div className="flex justify-center items-baseline gap-[16px] w-[80%] overflow-scroll md:overflow-visible pb-2">
        <TextAreaField
          label="Tell us"
          auto_focus={true}
          place_holder="Write as much or as little as you want."
          name="whatMatters"
          register={register("whatMatters")}
          error={errors.whatMatters?.message}
        />
      </div>

      <div className="flex flex-col gap-[12px] w-[80%]">
        <Button type="submit" colorScheme="primary">
          Complete
        </Button>
      </div>
    </div>
  );
};

export default WhatMatters;
