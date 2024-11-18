import React from "react";
import Link from "next/link";
import Button from "../shared/Button";

const GetStarted = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          We want to know you
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          Let’s create a more refined and personalized experience for you.
        </p>
      </div>

      <div className="h-[200px] w-[90%]">Some image here</div>
      <div className="w-[60%] space-y-[24px]">
        <Button
          type="button"
          colorScheme="primary"
          iconPath="/assets/icons/rocket_emoji.svg"
          onClick={() => onStart()}
        >
          Get Started{" "}
        </Button>
        <p className="font-[600] text-[12px] leading-[150%] text-jkitt-dark-200 text-center">
          By clicking on "Get started" I have acknowledged and agree to{" "}
          <Link href="#" className="text-jkitt-purple-500">
            Terms and Conditions
          </Link>{" "}
          of Jobkitt.
        </p>
      </div>
    </div>
  );
};

export default GetStarted;
