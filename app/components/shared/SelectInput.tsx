import React from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectInputProps {
  label?: string;
  options: Option[];
  placeholder?: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  value: string;
}

const SelectInput: React.FC<SelectInputProps> = ({
  label,
  options,
  placeholder,
  onChange,
  value,
}) => {
  return (
    <div className="flex flex-col items-start gap-[8px] w-full">
      {label && (
        <label
          htmlFor="select-input"
          className="text-[#11092D] text-[12px] font-[500]"
        >
          {label}
        </label>
      )}
      <select
        id="select-input"
        name="select-input"
        className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]`}
        onChange={onChange}
        value={value}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
