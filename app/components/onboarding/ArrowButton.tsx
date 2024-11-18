import React from "react";

const ArrowButton = ({ direction, isActive, onClick }) => {
  const arrowClass = isActive
    ? "stroke-current text-[#11092D]"
    : "stroke-current text-[#F0F3F6]";

  return (
    <button
      onClick={onClick}
      disabled={!isActive}
      className="focus:outline-none"
    >
      {direction === "left" ? (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.75"
            y="0.75"
            width="38.5"
            height="38.5"
            rx="19.25"
            fill="white"
          />
          <rect
            x="0.75"
            y="0.75"
            width="38.5"
            height="38.5"
            rx="19.25"
            stroke="#F0F3F6"
            strokeWidth="1.5"
          />
          <path
            d="M25.25 20L14.75 20M14.75 20L19.25 24.5M14.75 20L19.25 15.5"
            className={arrowClass}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.75"
            y="0.75"
            width="38.5"
            height="38.5"
            rx="19.25"
            fill="white"
          />
          <rect
            x="0.75"
            y="0.75"
            width="38.5"
            height="38.5"
            rx="19.25"
            stroke="#F0F3F6"
            strokeWidth="1.5"
          />
          <path
            d="M14.75 20H25.25M25.25 20L20.75 15.5M25.25 20L20.75 24.5"
            className={arrowClass}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};

export default ArrowButton;
