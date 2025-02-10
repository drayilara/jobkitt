import React, { PropsWithChildren, ReactNode } from "react";

interface TabButtonProps {
  onClick?: () => void;
  colorScheme: "primary" | "light" | "outline";
  iconPath?: ReactNode;
  children: ReactNode;
  disabled?: boolean;
  loading?: boolean;
}

const TabButton = ({
  onClick,
  iconPath,
  children,
  loading = false,
  colorScheme,
  disabled = false,
}: PropsWithChildren<TabButtonProps>) => {
  const getColorSchemeStyles = (scheme: string) => {
    switch (scheme) {
      case "light":
        return {
          text: "text-white",
          bg: "",
          border: "",
          hover: "",
          shadow:""
        };
      case "primary":
        return {
          text: "text-jkitt-purple-600",
          bg: "bg-white",
          border: "",
          hover: "",
          shadow:""
        };
    }
  };

  const styles = getColorSchemeStyles(colorScheme);

  return (
    <button
      className={`flex max-[424px]:flex-col justify-center items-center min-w-[40px] min-h-[40px] max-w-[70px] max-h-[70px] aspect-square   ${
        loading ? "" : "gap-2"
      } p-2 rounded-full  text-[12px] font-[500] ${styles.text} ${styles.bg} ${
        styles.border
      } ${styles.hover}  ${styles.shadow}`}
      onClick={onClick}
      type="button"
      disabled={disabled}
    >
      {iconPath && <span className=" text-[16px]">{iconPath}</span>}
      {children}
    </button>
  );
};

export default TabButton;
