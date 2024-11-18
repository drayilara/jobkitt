import React from 'react';

const Icon = ({ selected }) => {
  const fillColor = selected ? "#6B41F6" : "#928E9E";
  const strokeColor = selected ? "#6B41F6" : "#928E9E";

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="15" viewBox="0 0 18 15" fill="none">
      <g clipPath="url(#clip0_900_56480)">
        <path d="M14.0714 0.434738H3.95062C2.00371 0.434738 0.425781 2.01267 0.425781 3.95957V11.0406C0.425781 12.9872 2.00371 14.5655 3.95062 14.5655H14.0714C16.0179 14.5655 17.5962 12.9875 17.5962 11.0406V3.95957C17.5958 2.01267 16.0179 0.434738 14.0714 0.434738ZM9.57936 10.8448C5.61451 12.4094 2.14581 12.1801 1.83179 10.3329C1.51777 8.48573 4.47738 5.72003 8.44223 4.15544C12.4071 2.59085 15.8758 2.82009 16.1898 4.66729C16.5038 6.51449 13.5442 9.28019 9.57936 10.8448Z" fill={fillColor} stroke={strokeColor} strokeWidth="0.0392521" strokeMiterlimit="10"/>
      </g>
      <defs>
        <clipPath id="clip0_900_56480">
          <rect width="17.2093" height="14.17" fill="white" transform="translate(0.394531 0.414993)"/>
        </clipPath>
      </defs>
    </svg>
  );
};

export default Icon;
