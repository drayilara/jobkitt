import { useState } from 'react';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const ColorPicker = ({ colors, label, defaultColor, placeholder="Select" }) => {
  const [selectedColor, setSelectedColor] = useState(defaultColor || null);

  return (
    <Listbox value={selectedColor} onChange={setSelectedColor}>
      {({ open }) => (
        <>
          <Listbox.Label className="text-[#11092D] text-[12px] font-[500]">{label}</Listbox.Label>
          <div className="relative mt-2">
            <ListboxButton className="py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]">
              <span className="flex items-center">
                {selectedColor ? (
                  <>
                    <span
                      className="inline-block h-2 w-2 flex-shrink-0 rounded-full"
                      style={{ backgroundColor: selectedColor.color }}
                    />
                    <span className="ml-3 block truncate text-[#928E9E]">{selectedColor.name}</span>
                  </>
                ) : (
                  <span className="ml-3 block truncate text-[#928E9E]">{placeholder}</span>
                )}
              </span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </span>
            </ListboxButton>

            <ListboxOptions
              className="absolute z-10 mt-1 max-h-[150px] w-full overflow-auto shadow-lg bg-white py-[8px] px-[4px] text-base ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm rounded-[12px]"
            >
              {colors.map((color) => (
                <ListboxOption
                  key={color.name}
                  className={({ active }) =>
                    classNames(
                      active ? 'bg-indigo-600 text-white' : 'text-jkitt-dark-500',
                      'relative cursor-default select-none py-2 pl-3 pr-9',
                    )
                  }
                  value={color}
                >
                  {({ selected, active }) => (
                    <>
                      <div className="flex items-center">
                        <span
                          className="inline-block h-2 w-2 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: color.color }}
                        />
                        <span
                          className={classNames(selected ? 'font-semibold' : 'font-normal', 'ml-3 block truncate')}
                        >
                          {color.name}
                        </span>
                      </div>

                      {selected ? (
                        <span
                          className={classNames(
                            active ? 'text-white' : 'text-indigo-600',
                            'absolute inset-y-0 right-0 flex items-center pr-4',
                          )}
                        >
                          <CheckIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      ) : null}
                    </>
                  )}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </div>
        </>
      )}
    </Listbox>
  );
};

export default ColorPicker;
