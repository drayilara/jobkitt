import React from "react";

const Pencil = ({
  color = "#928E9E",
  width = "18",
  height = "19",
  viewBox = "0 0 18 19",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox={viewBox}
    fill="none"
  >
    <path
      d="M3 12.5V15.5L6 15.5L14.1515 7.34854C14.4485 7.05152 14.597 6.90299 14.6526 6.73175C14.7016 6.58111 14.7016 6.41891 14.6526 6.26828C14.597 6.09703 14.4485 5.94849 14.1515 5.65148L12.8485 4.34854L12.848 4.34803C12.5513 4.05136 12.403 3.90299 12.2318 3.84738C12.0812 3.79843 11.9189 3.79843 11.7683 3.84738C11.597 3.90302 11.4485 4.05152 11.1515 4.34854L3 12.5Z"
      stroke={color}
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export default Pencil;
