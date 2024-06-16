import React from "react";
import Image from "next/image";

const Card = ({ title, description, iconSrc, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex flex-col items-center p-6 border rounded-lg cursor-pointer transition-colors duration-300 ${
        selected
          ? "bg-gradient-to-b from-[#6B41F6] to-[#8967F8] text-white"
          : "bg-white text-gray-800 border-gray-200"
      }`}
    >
      
      <h3
        className={`text-lg font-semibold mb-2 ${
          selected ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h3>
      <p
        className={`text-center ${
          selected ? "text-gray-200" : "text-gray-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
};

export default Card;
