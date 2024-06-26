import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useKanban } from "@/app/context/KanbanContext";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function OptionsDropdown({ trigger, options }) {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <MenuButton className="flex items-center rounded-full bg-gray-100 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">
          <span className="sr-only">Open options</span>
          {trigger}
        </MenuButton>
      </div>

      <MenuItems
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right bg-jkitt-neutral-50 rounded-[8px] p-[12px] shadow-lg"
      >
          {options.map((option, index) => (
            <MenuItem key={index}>
              {({ focus }) => (
                <div
                  onClick={() => option.onClick()}
                  className={classNames(
                    focus ? "bg-jkitt-neutral-300" : "bg-jkitt-neutral-50",
                    `text-[14px] font-[500] leading-[21px] flex items-center p-2 gap-x-[4px] rounded-[4px] ${option.styles} cursor-pointer`
                  )}
                >
                  {option.icon && (
                    <option.icon />
                  )}
                  <span>{option.label}</span>
                </div>
              )}
            </MenuItem>
          ))}
      </MenuItems>
    </Menu>
  );
}
