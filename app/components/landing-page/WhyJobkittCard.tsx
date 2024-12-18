const Card = ({ title, description, icon, variant }) => {
  const isComingSoon = variant === "comingSoon";

  return (
    <div
      className={`p-[24px] bg-white border-t-[3px] min-h-[252px] min-w-[264px] max-w-[264px] border-[#6B41F6] rounded-[8px] ${
        isComingSoon ? "relative" : ""
      }`}
    >
      {/* Icon */}
      <div className="">
        <img src={icon} alt={`${title} icon`} />
      </div>

      {/* Title */}
      <div className="pt-[10px]">
        <h3 className="text-[14px] font-[600] text-jkitt-dark-400 mb-[16px]">{title}</h3>
        <p className="text-[12px] font-[400] text-jkitt-dark-400">{description}</p>
      </div>

      {/* Coming Soon Ribbon */}
      {isComingSoon && (
        <div
          className="absolute  -top-[0.79px] -right-[0.708px]"
        >
          <img src="/assets/icons/coming-soon.svg"/>
        </div>
      )}
    </div>
  );
};

export default Card;