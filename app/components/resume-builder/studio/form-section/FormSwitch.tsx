import CustomSwitch from "@/app/components/shared/Switch";

const FormSwitch = ({
  enabled,
  setEnabled,
  label,
  gap = "gap-3",
  textSize = "text-xs",
  size = "w-[34px] h-[18px]",
  circleSize = "w-[12px] h-[12px]",
  customTranslate = "group-data-[checked]:translate-x-[16px]",
}) => {
  return (
    <div className={`my-3 flex items-center ${gap}`}>
      <CustomSwitch
        enabled={enabled}
        setEnabled={setEnabled}
        size={`${size} pl-[1px]`}
        circleSize={circleSize}
        centered
        customTranslate={customTranslate}
      />
      <span className={`font-medium ${textSize}`}>{label}</span>
    </div>
  );
};

export default FormSwitch;
