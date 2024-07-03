import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface TextAreaFieldProps {
  label: string;
  name: string;
  register?: UseFormRegisterReturn;
  error?: string;
  auto_focus?: boolean;
  place_holder: string;
  height?: string
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  name,
  register,
  error,
  auto_focus,
  place_holder,
  height="200"
}) => {
  return (
    <div className="flex flex-col items-start gap-[8px] w-full">
      <label htmlFor={name} className="text-[#11092D] text-[12px] font-[500]">
        {label}
      </label>

      <div className="flex items-center w-full">
        <textarea
          autoFocus={auto_focus}
          placeholder={place_holder}
          id={name}
          {...register}
          className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px] min-h-[${height}px]`}
        ></textarea>
      </div>

      {error && <p className="mt-2 text-[12px] text-red-400">{error}</p>}
    </div>
  );
};

export default TextAreaField;
