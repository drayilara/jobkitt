"use client";

const Fraction = ({ percentage }) => {
  return (
    <div className={`flex justify-center items-center`}>
      {/* <span
        className={`text-[14px] font-[500] leading-[21px] text-jkitt-dark-500`}
      >
        {percentage}
      </span> */}
      <span
        className={`text-[14px] font-[500] leading-[21px] text-jkitt-purple-500`}
      >
        {percentage}%
      </span>
    </div>
  );
};

export default Fraction;
