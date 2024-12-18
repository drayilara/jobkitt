import React, { PropsWithChildren, ReactNode } from "react";

interface ButtonProps {
  type?: "submit" | "button" | "reset";
  onClick?: () => void;
  colorScheme: "primary" | "light" | "outline";
  iconPath?: ReactNode;
  children: ReactNode;
  disabled?: boolean;
}

const Button = ({
  type = "button",
  onClick,
  iconPath,
  children,
  colorScheme,
  disabled = false,
}: PropsWithChildren<ButtonProps>) => {
  const getColorSchemeStyles = (scheme: string) => {
    switch (scheme) {
      case "light":
        return {
          text: "text-jkitt-dark-300",
          bg: "bg-jkitt-neutral-300",
          border: "",
          hover: "",
        };
      case "primary":
        return {
          text: "text-white",
          bg: "bg-jkitt-purple-600",
          border: "",
          hover: "",
        };
      case "outline":
        return {
          text: "text-gray-500",
          bg: "bg-jkitt-neutral-50",
          border: "border-[1.5px] border-jkitt-neutral-600",
          hover: "",
        };
      default:
        return {
          text: "text-gray-600",
          bg: "bg-gray-100",
          border: "border border-gray-200",
          hover: "hover:bg-gray-200",
        };
    }
  };

  const styles = getColorSchemeStyles(colorScheme);

  return (
    <button
      className={`flex items-center gap-[8px] px-[12px] py-[4px] rounded-[8px] text-[12px] font-[500] h-[32px] ${styles.text} ${styles.bg} ${styles.border} ${styles.hover}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {iconPath && <span>{iconPath}</span>}
      {children}
    </button>
  );
};

export default Button;
