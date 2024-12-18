import CustomDatePicker from "@/app/components/shared/CustomDatePicker";
import FormSwitch from "./FormSwitch";
import { useState } from "react";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const DateFieldWithToggle = ({
  label,
  showStartDate = true,
  endDate = true,
  EndDateLabel = "End Date",
  input = null,
  marginBottom = "mb-2",
  fieldNameAndIndex = "",
}) => {
  const [active, setActive] = useState(false);

  const handleEnabled = () => {
    setActive((prevActive) => {
      const newActive = !prevActive;
      setValue(
        endDate
          ? `${fieldNameAndIndex}.endDate`
          : `${fieldNameAndIndex}.graduationDate`,
        newActive ? "present" : "dd/mm/yyyy"
      );
      return newActive;
    });
  };

  const {
    form: { register, setValue },
  } = useResumeBuilder();
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex gap-3 w-full">
        {showStartDate ? (
          <CustomDatePicker
            label="Start Date"
            left
            register={register(`${fieldNameAndIndex}.startDate`)}
            name={`${fieldNameAndIndex}.startDate`}
            setValue={setValue}
          />
        ) : (
          <div className="w-full">{input}</div>
        )}
        {active === false ? (
          <CustomDatePicker
            label={EndDateLabel}
            register={
              endDate
                ? register(`${fieldNameAndIndex}.endDate`)
                : register(`${fieldNameAndIndex}.graduationDate`)
            }
            name={
              endDate
                ? `${fieldNameAndIndex}.endDate`
                : `${fieldNameAndIndex}.graduationDate`
            }
            setValue={setValue}
            marginBottom={marginBottom}
          />
        ) : (
          <div className="w-full">
            {/* Disable input Field */}
            <label className="text-jkitt-dark-100 text-[12px] font-semibold mb-2 block">
              {EndDateLabel}
            </label>
            <input
              type="text"
              className={`py-[8px] px-[12px] border-none bg-jkitt-neutral-200 w-full text-xs font-[500] leading-[19.6px] text-jkitt-dark-100 rounded-[12px] cursor-pointer outline-none focus:outline-none focus:ring-0 focus:border-none `}
              readOnly
              value={"dd/mm/yyyy"}
            />
          </div>
        )}
      </div>
      <FormSwitch enabled={active} setEnabled={handleEnabled} label={label} />
    </div>
  );
};

export default DateFieldWithToggle;
