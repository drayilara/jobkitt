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
          text: "text-jkitt-dark-300",
          bg: "",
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
    }
  };

  const styles = getColorSchemeStyles(colorScheme);

  return (
    <button
      className={`flex max-[424px]:flex-col justify-center items-center  ${
        loading ? "" : "gap-2"
      } p-2 rounded-lg  text-[12px] font-[500] ${styles.text} ${styles.bg} ${
        styles.border
      } ${styles.hover}`}
      onClick={onClick}
      type="button"
      disabled={disabled}
    >
      {iconPath && <span>{iconPath}</span>}
      {children}
    </button>
  );
};

export default TabButton;
