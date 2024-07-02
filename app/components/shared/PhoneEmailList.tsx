import React, { useState } from 'react';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const ContactListbox = ({ contacts, type }) => {
  const [selected, setSelected] = useState(contacts[0]);

  if (contacts.length === 1) {
    return (
      <a
        href={type === 'email' ? `mailto:${contacts[0]}` : `tel:${contacts[0]}`}
        className="block text-[12px] font-[500] leading-6 text-jkitt-purple-500 underline"
      >
        {contacts[0]}
      </a>
    );
  }

  return (
    <Listbox value={selected} onChange={setSelected}>
      {({ open }) => (
        <>
          <div className="relative">
            <ListboxButton className="relative w-full cursor-default rounded-md bg-white pl-3 pr-10 text-left text-[12px] font-[500] leading-6">
              <span className="inline-flex w-full truncate">
                <span className="truncate">{selected}</span>
              </span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronDownIcon
                  className="h-5 w-5 text-gray-400"
                  aria-hidden="true"
                />
              </span>
            </ListboxButton>

            <ListboxOptions className="absolute z-10 mt-1 w-full overflow-auto rounded-md bg-white text-base shadow-lg focus:outline-none sm:text-sm">
              {contacts.map((contact, index) => (
                <ListboxOption
                  key={index}
                  className={({ active }) =>
                    classNames(
                      active ? "underline text-jkitt-purple-500" : "",
                      !active ? "text-gray-900" : "",
                      "relative cursor-default select-none text-[12px] font-[500] leading-6"
                    )
                  }
                  value={contact}
                >
                  {({ selected, active }) => (
                    <a
                      href={
                        type === "email"
                          ? `mailto:${contact}`
                          : `tel:${contact}`
                      }
                      className={classNames(
                        active ? "underline text-jkitt-purple-500" : "",
                        !active ? "text-gray-900" : "",
                        "flex items-center pl-3 pr-9 w-full",
                        "cursor-pointer"
                      )}
                    >
                      <div className="flex">
                        <span
                          className={classNames(
                            selected ? "font-normal" : "font-normal",
                            "truncate"
                          )}
                        >
                          {contact}
                        </span>
                      </div>
                    </a>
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

export default ContactListbox;
