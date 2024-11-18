import React from "react";
import Image from "next/image";

const Card = ({ title, description, iconSrc, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        background: selected
          ? "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)"
          : "#FFFFFF",
      }}
      className={`flex flex-col gap-[32px] items-center p-[16px] border rounded-[12px] min-w-[200px] h-[200px] w-[200px] cursor-pointer transition-colors duration-300 ${
        selected ? "" : "bg-jkitt-neutral-50 border-jkitt-neutral-600"
      }`}
    >
      <Image src={iconSrc} alt="stage icon" width={25} height={26} />
      <div className="space-y-[10px] text-center">
        <h3
          className={`text-[16px] font-[700] leading-[150%] ${
            selected ? "text-jkitt-neutral-50" : "text-jkitt-dark-500"
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-[14px] font-[500] leading-[150%] ${
            selected ? "text-jkitt-purple-100" : "text-jkitt-dark-200"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
