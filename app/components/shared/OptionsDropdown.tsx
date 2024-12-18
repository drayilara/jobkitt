import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useIsClient } from "@/app/context/IsClientContext";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function OptionsDropdown({
  trigger,
  options,
  highlightTrigger = true,
  orientation = "left",
  triggerHandler = () => {},
  wFull = "",
}) {
  const isClient = useIsClient();
  return (
    <Menu as="div" className={`relative inline-block text-left ${wFull}`}>
      <div onClick={() => triggerHandler()} className={`${wFull}`}>
        <MenuButton
          className={`${
            highlightTrigger &&
            "flex items-center rounded-full bg-gray-100 -z-1 text-gray-400 hover:text-gray-600 focus:outline-none"
          } ${wFull}`}
        >
          <span className="sr-only">Open options</span>
          {isClient && trigger}
        </MenuButton>
      </div>

      <MenuItems
        className={`absolute ${
          orientation === "left" ? "right-0" : "left-0"
        } z-10 mt-2 w-56 origin-top-right bg-jkitt-neutral-50 rounded-[8px] p-[12px] shadow-lg`}
      >
        {options.map((option, index) => (
          <MenuItem key={index}>
            {({ active }) => (
              <div
                onClick={() => option.onClick()}
                className={classNames(
                  active ? "bg-jkitt-neutral-300" : "bg-jkitt-neutral-50",
                  "text-[14px] font-[500] leading-[21px] flex items-center p-2 gap-x-[4px] rounded-[4px] cursor-pointer",
                  option.styles
                )}
              >
                {option.icon && <option.icon />}
                <span>{option.label}</span>
              </div>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
