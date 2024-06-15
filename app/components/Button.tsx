import Image from 'next/image';
import React, { PropsWithChildren, ReactNode } from 'react';
import { motion } from 'framer-motion';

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
  const defaultStyles = `rounded-[12px] w-full flex items-center justify-center gap-[8px] py-[8px] px-[12px] font-[500] ${colorScheme === "gray" ? "text-jkitt-dark-500" : "text-jkitt-neutral-50"}`;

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
    <motion.button
      whileHover={{ scale: 1.02, translateY: -2 }}
      transition={{ type: 'spring', stiffness: 300 }}
      style={{
        background: isGradient
          ? "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)"
          : "#F9FAFB",
        
      }}
      className={defaultStyles}
      onClick={onClick}
      type={type}
    >
      {getIcon()}
      <span className="text-[14px]">{children}</span>
    </motion.button>
  );
};

export default Button;
