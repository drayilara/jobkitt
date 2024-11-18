"use client";


const Fraction = ({num, denom}) => {

  return (
      <div className={`flex justify-center items-end`}>
          <span className={`text-[14px] font-[500] leading-[21px] text-jkitt-dark-500`}>{num}</span>
          <span className={`text-[12px] font-[500] leading-[21px] text-jkitt-dark-200`}>/{denom}</span>
      </div>
  );
};

export default Fraction;
