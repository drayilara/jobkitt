import Image from "next/image";
import React, { PropsWithChildren, ReactNode } from "react";
import { motion } from "framer-motion";
import LoadingIcon from "@/app/components/icons/LoadingIcon"

interface ButtonProps {
  type?: "submit" | "button" | "reset";
  onClick?: () => void;
  colorScheme:
  | "primary"
  | "light"
  | "dark"
  | "gray"
  | "disabled"
  | "transparent"
  | "white"
  | "mobile-light";
  iconPath?: string | ReactNode;
  iconPosition?: "left" | "right";
  children: ReactNode;
  disabled?: boolean;
  loading?: boolean
  paddingY?: string
  font?: string
  loadingColor?: string
}

const Button = ({
  type = "button",
  onClick,
  iconPath,
  children,
  colorScheme,
  iconPosition = "left", // default value
  disabled = false,
  loading = false,
  paddingY='py-[8px]',
  font='text-[14px]',
  loadingColor='text-white'
}: PropsWithChildren<ButtonProps>) => {
  const getColorSchemeStyles = (scheme: string) => {
    switch (scheme) {
      case "light":
        return {
          text: "text-jkitt-dark-200",
          bg: "bg-jkitt-neutral-500",
          border: "border-[1.5px] border-jkitt-neutral-800",
          hover: "hover:bg-jkitt-neutral-600 hover:text-jkitt-dark-500",
        };
      
      case "white":
        return {
          text: "text-jkitt-dark-400",
          bg: "bg-jkitt-neutral-200",
          border: "border-[1.5px] border-jkitt-neutral-600",
          hover: "hover:bg-jkitt-neutral-700 hover:text-jkitt-dark-500",
        };
      case "primary":
        return {
          text: "text-jkitt-neutral-50",
          bg: "bg-gradient-to-b from-[#6B41F6] to-[#8967F8]",
          border: "",
          hover:
            "hover:bg-gradient-to-b hover:from-[#6B41F6] hover:to-[#8967F8]",
        };
      case "gray":
        return {
          text: "text-jkitt-dark-200",
          bg: "bg-jkitt-neutral-600",
          border: "",
          hover:
            "hover:bg-gradient-to-b from-[#6B41F6] to-[#8967F8] hover:text-jkitt-neutral-50",
        };
      case "dark":
        return {
          text: "text-jkitt-neutral-50",
          bg: "bg-jkitt-dark-700",
          border: "",
          hover: "hover:bg-jkitt-dark-800",
        };
      case "disabled":
        return {
          text: "text-white",
          bg: "bg-gray-300",
          border: "",
          hover: "",
        };
      case "transparent":
        return {
          text: "text-jkitt-purple-500",
          bg: "",
          border: "border-[1.5px] border-jkitt-purple-500 ",
          hover: "",
        };
      case "mobile-light":
        return {
          text: "text-jkitt-dark-300",
          bg: "bg-jkitt-neutral-300",
          border: "",
          hover: "",
        };
      default:
        return {
          text: "text-jkitt-neutral-50",
          bg: "bg-jkitt-neutral-500",
          border: "",
          hover: "hover:bg-jkitt-neutral-600",
        };
    }
  };

  const styles = getColorSchemeStyles(colorScheme);

  const getIcon = () => {
    if (iconPath && typeof iconPath !== "string") return iconPath;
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
      whileHover={{ scale: 1.01, translateY: -1 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`rounded-[12px] min-w-max flex items-center justify-center ${
        iconPath ? "gap-[8px]" : ""
      } ${paddingY} px-[12px] font-[500] ${styles.text} ${styles.bg} ${styles.border} ${
        styles.hover
      } transition-colors duration-300`}

      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {iconPosition === "left" && <span>{getIcon()}</span>}
       <span className={`${font} flex items-center gap-[6px]`}>
        {loading && <LoadingIcon textColor={loadingColor}/>}
        {children}
      </span>
      {iconPosition === "right" && <span>{getIcon()}</span>}
    </motion.button>
  );
};

export default Button;
