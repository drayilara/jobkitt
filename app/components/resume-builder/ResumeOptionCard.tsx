const ResumeOptionCard = ({
  icon,
  title,
  description,
  isActive,
  setActive,
}) => {
  return (
    <div
      className={`w-[377px] max-lg:w-full min-h-[241px] h-[241px] rounded-[10px] border  ${
        isActive
          ? "border-jkitt-purple-500  shadow-[0_0_12px_rgba(128,90,213,0.6)]"
          : "border-jkitt-dark-200"
      }  text-center cursor-pointer `}
      onClick={setActive}
    >
      <div
        className={`w-[22px] h-[22px] rounded-full border mt-[14px] ml-[18px]  mb-[26px] ${
          isActive ? " border-jkitt-purple-500" : "border-jkitt-dark-200"
        }`}
      >
        <div
          className={
            isActive
              ? "bg-jkitt-purple-500 border border-white w-[20px] h-[20px] rounded-full"
              : ""
          }
        ></div>
      </div>
      <div className="flex flex-col items-center">
        <div className="flex justify-center items-center mx-auto mb-[17px]">
          {icon}
        </div>
        {/* Title */}
        <h3 className="text-base font-semibold text-jkitt-dark-500">{title}</h3>
        {/* Description */}
        <p className="text-sm text-jkitt-dark-200 mt-3 max-w-[198px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ResumeOptionCard;
