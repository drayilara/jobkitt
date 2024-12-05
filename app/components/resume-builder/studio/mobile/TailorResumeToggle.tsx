"use client";

import React, { useState } from "react";
import { FaMagic } from "react-icons/fa";
import CustomSwitch from "@/app/components/shared/Switch";
import PreStudioModalContainer from "../../dashboard/PreStudioModalContainer";

const TailorResumeToggle = () => {
  const [enabled, setEnabled] = useState(true);
  const handleCancel = () => {
    setEnabled(false);
  };
  return (
    <div
      className={`flex items-center justify-center gap-[8px] w-full px-[12px] py-[4px] h-[35px]  rounded-[8px] ${
        enabled
          ? "bg-jkitt-neutral-50 border border-jkitt-neutral-600"
          : "bg-jkitt-neutral-300"
      }`}
      style={{ marginBottom: "24px" }}
    >
      <CustomSwitch
        enabled={enabled}
        setEnabled={setEnabled}
        size="w-[24px] h-[12px]"
        circleSize="w-[8px] h-[8px]"
        customTranslate="group-data-[checked]:translate-x-[11px]"
        centered
      />
      <p className={` text-jkitt-dark-300 text-[12px] font-[500]`}>
        {enabled ? "You are in Tailor Mode" : "Tailor Resume"}
      </p>
      <MagicIcon />
      <div className="flex justify-center items-center ">
        <PreStudioModalContainer
          open={enabled}
          config={{
            handleCancel: handleCancel,
          }}
          activeModal={"tailorResume"}
          setActiveModal={undefined}
        />
      </div>
    </div>
  );
};

export default TailorResumeToggle;

const MagicIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
    >
      <path
        d="M11.375 4.37509L10.5058 5.24426L8.75583 3.49426L9.625 2.62509C9.87 2.38009 10.185 2.26343 10.5 2.26343C10.815 2.26343 11.13 2.38009 11.375 2.62509C11.8592 3.10926 11.8592 3.89093 11.375 4.37509Z"
        fill="url(#paint0_linear_2657_1096)"
      />
      <path
        d="M10.0975 5.65845L3.79165 11.9584C3.30749 12.4426 2.52582 12.4426 2.04165 11.9584C1.55749 11.4743 1.55749 10.6926 2.04165 10.2084L8.34749 3.90845L10.0975 5.65845Z"
        fill="url(#paint1_linear_2657_1096)"
      />
      <path
        d="M5.80417 2.04155L6.04333 1.23072C6.06667 1.15489 6.04333 1.07322 5.99083 1.01489C5.93833 0.956554 5.845 0.933221 5.76917 0.956554L4.95833 1.19572L4.1475 0.956554C4.07167 0.933221 3.99 0.956554 3.93167 1.00905C3.87333 1.06739 3.85583 1.14905 3.87917 1.22489L4.1125 2.04155L3.87333 2.85239C3.85 2.92822 3.87333 3.00989 3.92583 3.06822C3.98417 3.12655 4.06583 3.14405 4.14167 3.12072L4.95833 2.88739L5.76917 3.12655C5.7925 3.13239 5.81 3.13822 5.83333 3.13822C5.89167 3.13822 5.94417 3.11489 5.99083 3.07405C6.04917 3.01572 6.06667 2.93405 6.04333 2.85822L5.80417 2.04155Z"
        fill="url(#paint2_linear_2657_1096)"
      />
      <path
        d="M3.47082 5.54155L3.70999 4.73072C3.73332 4.65489 3.70999 4.57322 3.65749 4.51489C3.59916 4.45655 3.51749 4.43905 3.44166 4.46239L2.62499 4.69572L1.81416 4.45655C1.73832 4.43322 1.65666 4.45655 1.59832 4.50905C1.53999 4.56739 1.52249 4.64905 1.54582 4.72489L1.77916 5.54155L1.53999 6.35239C1.51666 6.42822 1.53999 6.50989 1.59249 6.56822C1.65082 6.62655 1.73249 6.64405 1.80832 6.62072L2.61916 6.38155L3.42999 6.62072C3.44749 6.62655 3.47082 6.62655 3.49416 6.62655C3.55249 6.62655 3.60499 6.60322 3.65166 6.56239C3.70999 6.50405 3.72749 6.42239 3.70416 6.34655L3.47082 5.54155Z"
        fill="url(#paint3_linear_2657_1096)"
      />
      <path
        d="M12.2208 8.45831L12.46 7.64747C12.4833 7.57164 12.46 7.48997 12.4075 7.43164C12.3492 7.37331 12.2675 7.35581 12.1917 7.37914L11.3808 7.61831L10.57 7.37914C10.4942 7.35581 10.4125 7.37914 10.3542 7.43164C10.2958 7.48997 10.2783 7.57164 10.3017 7.64747L10.5408 8.45831L10.3017 9.26914C10.2783 9.34497 10.3017 9.42664 10.3542 9.48497C10.4125 9.54331 10.4942 9.56081 10.57 9.53747L11.3808 9.29831L12.1917 9.53747C12.2092 9.54331 12.2325 9.54331 12.2558 9.54331C12.3142 9.54331 12.3667 9.51997 12.4133 9.47914C12.4717 9.42081 12.4892 9.33914 12.4658 9.26331L12.2208 8.45831Z"
        fill="url(#paint4_linear_2657_1096)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_2657_1096"
          x1="10.247"
          y1="2.26343"
          x2="10.247"
          y2="5.24426"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_2657_1096"
          x1="5.88801"
          y1="3.90845"
          x2="5.88801"
          y2="12.3216"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_2657_1096"
          x1="4.95881"
          y1="0.94751"
          x2="4.95881"
          y2="3.13822"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_2657_1096"
          x1="2.62499"
          y1="4.44751"
          x2="2.62499"
          y2="6.63072"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
        <linearGradient
          id="paint4_linear_2657_1096"
          x1="11.3837"
          y1="7.36914"
          x2="11.3837"
          y2="9.54747"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6B41F6" />
          <stop offset="1" stop-color="#8967F8" />
        </linearGradient>
      </defs>
    </svg>
  );
};
