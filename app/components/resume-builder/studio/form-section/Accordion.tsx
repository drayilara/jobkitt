import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { FaPlus, FaMinus } from "react-icons/fa6";

const Accordion = ({ icon, label, children }) => {
  return (
    <Disclosure as="div" className="py-2 w-full">
      <dt>
        <DisclosureButton className="group flex w-full items-center justify-between">
          <div className="flex items-center justify-center gap-2">
            <span className="flex-shrink-0">{icon}</span>
            <span className="text-jkitt-dark-200 text-sm font-medium leading-none">
              {label}
            </span>
          </div>
          <span className="flex  items-center text-jkitt-dark-200">
            <FaPlus
              aria-hidden="true"
              className="size-[14px] group-data-[open]:hidden "
            />
            <FaMinus
              aria-hidden="true"
              className="size-[14px] [.group:not([data-open])_&]:hidden"
            />
          </span>
        </DisclosureButton>
      </dt>
      <DisclosurePanel as="div" className="mt-4 ">
        {children}
      </DisclosurePanel>
    </Disclosure>
  );
};

export default Accordion;
