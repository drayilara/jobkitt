import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface InputFieldProps {
  label: string;
  name: string;
  type: 'text' | 'email';
  register: UseFormRegisterReturn;
  error?: string;
  autoFocus: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type,
  register,
  error,
  autoFocus,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        autoFocus={autoFocus}
        id={name}
        type={type}
        {...register}
        className={``}
      />

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default InputField;
