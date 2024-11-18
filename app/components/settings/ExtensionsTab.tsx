import React from "react";
import ExtensionBanner from "@/app/components/icons/ExtensionBanner"


const ExtensionsTab = () => {
  return (
    <div>
    <h1 className="text-[25px] font-[600] text-jkitt-dark-500 mb-[32px]">
        Extension
      </h1>
    <div className="flex flex-col items-center justify-center py-[64px]">
      <div className="relative mb-[24px]">
        <ExtensionBanner />
      </div>

      <div className="text-jkitt-dark-500 text-[25px] font-[600] text-center space-y-[24px]">
        <h2 className="text-jkitt-dark-500 text-[25px] font-[600]">Coming soon</h2>
        <p className="text-jkitt-dark-200 text-[14px] font-[500]">
         We're working on integrating your favorite tools <br /> to streamline your job application process.
        </p>
      </div>
    </div>
    </div>
  );
};

export default ExtensionsTab;
