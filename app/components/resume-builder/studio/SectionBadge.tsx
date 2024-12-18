
const SectionBadge = ({ label, icon: Icon, bgColor = "bg-jkitt-neutral-50", textColor = "text-jkitt-dark-500"}) => {
  return (
    <div
      className={`flex items-center justify-center h-[29px] px-[12px] py-[4px] gap-[8px] ${bgColor} ${textColor} rounded-[8px] border-[1.5px]`}
    >
      {Icon && <Icon />}
      <span className="text-[12px] font-[600]">{label}</span>
    </div>
  );
};

export default SectionBadge;
