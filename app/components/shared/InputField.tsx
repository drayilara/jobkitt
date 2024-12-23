import Image from "next/image";
import React from "react";
import { UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
  label: string;
  name: string;
  type: "text" | "email" | "textarea";
  inputStyle?: string;
  smallPlaceHolder?: boolean;
  register?: UseFormRegisterReturn;
  labelWeight?: string;
  error?: string;
  auto_focus?: boolean;
  place_holder: string;
  rightIconPath?: string;
  width?: number;
  height?: number;
  defaultValue?: any
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type,
  register,
  error,
  auto_focus,
  defaultValue,
  place_holder,
  rightIconPath,
  smallPlaceHolder = false,
  labelWeight,
  width = 24,
  height = 24,
}) => {
  return (
    <div className="flex flex-col items-start gap-[8px] w-full">
      <label
        htmlFor={name}
        className={`text-[#11092D] text-[12px]  ${
          labelWeight ? labelWeight : "font-[500]"
        }`}
      >
        {label}
      </label>

      <div className="flex items-center w-full">
        {type === "textarea" ? (
          <textarea
            autoFocus={auto_focus}
            placeholder={place_holder}
            id={name}
            default_value={defaultValue || ""}
            {...register}
            className={`py-[8px] min-h-[150px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]${
              smallPlaceHolder ? "text-xs leading-none" : ""
            }`}
          />
        ) : (
          <input
            autoFocus={auto_focus}
            placeholder={place_holder}
            id={name}
            type={type}
            default_value={defaultValue || ""}
            {...register}
            className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px] ${
              smallPlaceHolder ? "text-xs" : ""
            }`}
          />
        )}

        {rightIconPath && (
          <Image
            className="-ml-[35px]"
            src={rightIconPath}
            alt="button icon"
            width={width}
            height={height}
          />
        )}
      </div>

      {error && <p className="mt-2 text-[12px] text-red-400">{error}</p>}
    </div>
  );
};

export default InputField;
