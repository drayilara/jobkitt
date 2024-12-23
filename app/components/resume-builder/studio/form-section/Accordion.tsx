import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";

const Accordion = ({ icon, label, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="py-2 w-full">
      <dt>
        <button
          onClick={handleToggle}
          aria-expanded={isOpen}
          className="group flex w-full items-center justify-between"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="flex-shrink-0">{icon}</span>
            <span className="text-jkitt-dark-200 text-sm font-medium leading-none">
              {label}
            </span>
          </div>
          <span className="flex items-center text-jkitt-dark-200">
            {isOpen ? (
              <FaMinus aria-hidden="true" className="size-[14px]" />
            ) : (
              <FaPlus aria-hidden="true" className="size-[14px]" />
            )}
          </span>
        </button>
      </dt>
      <div className={`mt-4 ${!isOpen ? "hidden" : ""}`}>{children}</div>
    </div>
  );
};

export default Accordion;
