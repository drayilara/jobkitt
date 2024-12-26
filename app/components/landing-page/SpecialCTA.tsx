import React from "react";
import usePushToAuth from "@/app/lib/push-to-auth";

const SpecialCTA = () => {
  const pushToSignUp = usePushToAuth("sign-up");
  return (
    <div
      className="relative w-full bg-cover bg-center lg:p-[120px] px-[20px] py-[120px]"
      style={{
        backgroundImage: "url('/assets/icons/new-cta-bg.png')"
      }}
    >
      <div className="md:pt-[46px]">
        <h1 className="font-[600]  text-[32px] md:text-[48px]] text-white">
          Your Dream Job Starts with the{" "}
          <br />
          Perfect Resume
        </h1>
        <p className="text-[18px] md:text-[24px] font-[600] mt-[16px] text-white">
          Build a resume that showcases your strengths and catches recruiters'
          attention. <br />
          Create, customize, and land your next opportunity in minutes!
        </p>
        <div className="mt-[24px]">
          <button onClick={pushToSignUp} className="bg-white text-indigo-600 font-[600] text-[14px] py-[8px] px-[32px] rounded-[12px]">
            Build your Resume now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpecialCTA;
