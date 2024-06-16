import React from "react";
import Button from "../shared/Button";


const SalaryGoal = ({ salary, handleSliderChange }) => {
  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          What is your salary goal?
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          Little, average, a lot? Let us know
        </p>
      </div>

      <div className="flex flex-col justify-center items-center gap-[32px] w-[55%]">
      <div className="font-[600] text-[14px] leading-[150%]">
        <span className="text-4xl font-bold text-jkitt-dark-100">$ {salary}</span>
        <span className="text-jkitt-dark-100">.00</span>
      </div>

        {/* change this slider later */}
        <input
          type="range"
          min="0"
          max="200000"
          step="1000"
          value={salary}
          onChange={handleSliderChange}
          className="slider w-full"
        />
      </div>

      <div className="flex flex-col gap-[12px] w-[60%]">
        <Button type="button" colorScheme="gray">
            Next step
        </Button>
        <Button type="button" colorScheme="light">
            Skip all steps
        </Button>
      </div>
    </div>
  );
};

export default SalaryGoal;
