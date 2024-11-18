// src/FreeServiceAnnouncement.js
import React from "react";
import JobkittPurpleIconWithStar from "@/app/components/icons/JobkittPurpleIconWithStar"
import SmallStarIcon from "@/app/components/icons/SmallStarIcon"

const discordInviteLink = "https://discord.gg/ns8zrEqS"
  
const Billing = () => {
  return (
    <div>
      <h1 className="text-[25px] font-[600] text-jkitt-dark-500 mb-[32px]">
        Billing and usage
      </h1>
      <div className="flex flex-col items-center justify-center py-[64px]">
        <div className="relative mb-[24px]">
          <JobkittPurpleIconWithStar />
          <div className="absolute -top-2 -right-1">
            <SmallStarIcon />
          </div>
        </div>

        <div className="text-jkitt-dark-500 text-[25px] font-[600] text-center space-y-[24px]">
          <h1>
            Jobkitt is currently{" "}
            <span className="text-jkitt-purple-500">FREE!</span>
          </h1>
          <p className="text-jkitt-dark-200 text-[14px] font-[500]">
            You can pay us back by joining our <br />{" "}
            <a
              href={discordInviteLink}
              target="_blank"
              className="text-jkitt-purple-500"
            >
              community
            </a>{" "}
            and helping other jobseekers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Billing;
