const ResumeOptionCard = ({
  icon,
  title,
  description,
  isActive,
  setActive,
}) => {
  return (
    <div
      className={`basis-1/2 min-h-[242px] h-[242px] rounded-lg border ${
        isActive
          ? "border-jkitt-purple-500  shadow-lg"
          : "border-jkitt-dark-200"
      } p-6 text-center cursor-pointer`}
      onClick={setActive}
    >
      <div
        className={`w-[22px] h-[22px] rounded-full border mb-6 ${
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
      <div className="flex justify-center items-center mx-auto mb-4">
        {icon}
      </div>
      {/* Title */}
      <h3 className="text-base font-semibold text-jkitt-dark-500">{title}</h3>
      {/* Description */}
      <p className="text-sm text-jkitt-dark-200 mt-3 mb-7">{description}</p>
    </div>
  );
};

export default ResumeOptionCard;
