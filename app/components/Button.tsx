import Image from 'next/image';
import React, { PropsWithChildren, ReactNode } from 'react';

interface ButtonProps {
  type?: 'submit' | 'button' | 'reset';
  onClick?: () => void;
  colorScheme: 'primary' | 'light' | 'dark' | 'gray';
  isGradient?: boolean;
  iconPath?: string | ReactNode;
  children: ReactNode;
}

const Button = ({
  type = 'button',
  onClick,
  iconPath,
  children,
  colorScheme,
  isGradient,
}: PropsWithChildren<ButtonProps>) => {
  const defaultStyles = ` rounded-[12px] w-full flex items-center justify-center gap-[8px] py-[8px] px-[12px]`;

  const getColorScheme = () => {
    if (colorScheme === 'gray')
      return ` bg-[#F9FAFB] text-[#11092D] font-[500]`;

    if (colorScheme === 'primary') {
      return (
        isGradient &&
        ' bg-button-gradient-primary transition-all delay-0 duration-1000 ease-in-out hover:bg-button-gradient-primary-hover text-[#fff] font-[500]'
      );
    }

    return ``;
  };

  const getIcon = () => {
    if (iconPath && typeof iconPath !== 'string') return iconPath;
    if (iconPath)
      return (
        <Image
          className="cursor-pointer"
          src={iconPath as string}
          alt="button icon"
          width={24}
          height={24}
        />
      );
  };

  return (
    <button
      className={defaultStyles + getColorScheme() + ' '}
      onClick={onClick}
      type={type}
    >
      {getIcon()}
      <span className="text-[14px]">{children}</span>
    </button>
  );
};

export default Button;
