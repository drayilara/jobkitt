import React, { useEffect, useRef } from "react";

const DropDownMenu = ({
  isOpen,
  options,
  className = "",
  optionStyle = "",
  smallText = false,
  onClose,
}: {
  isOpen: boolean;
  options: { icon: React.ReactNode; action: string; onClick: () => void }[];
  className?: string;
  optionStyle?: string;
  smallText?: boolean;
  onClose: () => void; // Function to close the dropdown
}) => {
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Close dropdown when clicking outside
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          onClose(); // Call the provided onClose function
        }
      };

      if (isOpen) {
        window.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        window.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className={`absolute left-0 bg-white rounded-lg shadow-xl flex flex-col ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {options.map((option, idx) => (
        <div
          key={idx}
          className={`flex items-center w-full cursor-pointer ${optionStyle}`}
          onClick={option.onClick}
        >
          <div>{option.icon}</div>
          <span
            className={`${
              smallText ? "text-xs" : "text-sm"
            } font-medium text-jkitt-dark-300`}
          >
            {option.action}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DropDownMenu;
