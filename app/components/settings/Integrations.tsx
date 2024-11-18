import React from "react";
import ComplexIntegrationAsset from "@/app/components/icons/ComplexIntegrationAsset"


const Integrations = () => {
  return (
    <div>
    <h1 className="text-[25px] font-[600] text-jkitt-dark-500 mb-[32px]">
        Integrations
      </h1>
    <div className="flex flex-col items-center justify-center py-[64px]">
      <div className="relative mb-[24px]">
        <ComplexIntegrationAsset />
      </div>

      <div className="text-jkitt-dark-500 text-[25px] font-[600] text-center space-y-[24px]">
        <h2 className="text-jkitt-dark-500 text-[25px] font-[600]">Coming soon</h2>
        <p className="text-jkitt-dark-200 text-[14px] font-[500]">
          We are working hard to sync jobkitt with your favorite tools
        </p>
      </div>
    </div>
    </div>
  );
};

export default Integrations;
