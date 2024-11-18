import React from "react";

const PurpleProfileAvatar = ({width, height}) => {
  return (
   <svg width={width} height={height} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_861_54048)">
        <rect width="72" height="72" rx="13.5" fill="url(#paint0_linear_861_54048)"/>
        <circle cx="36.3253" cy="30.6964" r="11.5714" fill="#BBA8FB"/>
        <circle cx="36.4861" cy="76.9822" r="30.8572" fill="#BBA8FB"/>
        </g>
        <defs>
        <linearGradient id="paint0_linear_861_54048" x1="36" y1="0" x2="36" y2="72" gradientUnits="userSpaceOnUse">
        <stop stop-color="#6B41F6"/>
        <stop offset="1" stop-color="#8967F8"/>
        </linearGradient>
        <clipPath id="clip0_861_54048">
        <rect width="72" height="72" rx="13.5" fill="white"/>
        </clipPath>
        </defs>
    </svg>

  );
};

export default PurpleProfileAvatar;
