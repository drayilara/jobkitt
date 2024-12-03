import CustomDatePicker from "@/app/components/shared/CustomDatePicker";
import FormSwitch from "./FormSwitch";
import { useState } from "react";

const DateFieldWithToggle = ({
  label,
  startDateRegister,
  endDateRegister,
  startDateName,
  endDateName,
  setValue,
  showStateState = true,
  EndDateLabel = "End Date",
  input = null,
  marginBottom = "mb-2",
}) => {
  const [active, setActive] = useState(false);
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex gap-3 w-full">
        {showStateState ? (
          <CustomDatePicker
            label="Start Date"
            left
            register={startDateRegister}
            name={startDateName}
            setValue={setValue}
          />
        ) : (
          <div className="w-full">{input}</div>
        )}
        {active === false ? (
          <CustomDatePicker
            label={EndDateLabel}
            register={endDateRegister}
            name={endDateName}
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
      <FormSwitch
        enabled={active}
        setEnabled={() => setActive(!active)}
        label={label}
      />
    </div>
  );
};

export default DateFieldWithToggle;
