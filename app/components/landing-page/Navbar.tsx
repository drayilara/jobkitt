"use client"

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Button from "@/app/components/shared/Button"
import Link from 'next/link'
import usePushToAuth from "@/app/lib/push-to-auth";

const navigation = [
  { name: "Home", href: "#"},
  /* { name: "Resume", href: "#", current: false }, */
  { name: "Cover Letter", href: ""},
  { name: "Pricing", href: ""},
  { name: "FAQ", href: ""},
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar({handleNavChange, current}) {
  const pushToSignUp = usePushToAuth("sign-up");
  const pushToSignIn = usePushToAuth("sign-in");

  return (
    <Disclosure as="nav" className="bg-jkitt-neutral-50">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-[120px] md:max-w-full"> {/* this would wrap all other container to align with the navbar */}
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile menu button*/}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden gap-1">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon
                aria-hidden="true"
                className="block size-6 group-data-[open]:hidden"
              />
              <XMarkIcon
                aria-hidden="true"
                className="hidden size-6 group-data-[open]:block"
              />
            </DisclosureButton>
            {/* <JobkittLogo /> troubleshoot this later  */}
          </div>

          {/* Web navigation items */}
          <div className="flex shrink-0 items-center gap-[8px] hidden sm:flex">
            <JobkittLogo />
            <h2 className="text-jkitt-dark-500 text-[24px] font-[600]">
              Jobkitt
            </h2>
          </div>
          <div className="hidden sm:ml-6 sm:block">
            <div className="flex space-x-[32px]">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavChange(item.name)}
                  className={classNames(
                    item.name === current
                      ? "text-jkitt-purple-500"
                      : "text-jkitt-dark-400",
                    "text-[14px] font-[400]"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>


          {/* Buttons area - web */}
          <div className="absolute inset-y-0 right-0 flex items-center gap-[12px] pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <Button type="button" colorScheme="light" onClick={pushToSignIn}>
              Login
            </Button>
            <Button type="button" colorScheme="primary" onClick={pushToSignUp}>
              Create my resume
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pb-3 pt-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              onClick={() => handleNavChange(item.name)}
              href={item.href}
              className={classNames(
                item.name === current
                  ? "bg-jkitt-purple-500 text-white"
                  : "text-jkitt-dark-500 hover:bg-jkitt-purple-500 hover:text-white",
                "block rounded-md px-3 py-2 text-base font-medium"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}


const JobkittLogo = () => {
    return (
       <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 30 24" fill="none">
  <g clip-path="url(#clip0_2994_4194)">
    <path d="M23.1461 0.0332031H6.00438C2.70688 0.0332031 0.0343018 2.70578 0.0343018 6.00329V17.9966C0.0343018 21.2935 2.70688 23.9667 6.00438 23.9667H23.1461C26.4429 23.9667 29.1162 21.2941 29.1162 17.9966V6.00329C29.1155 2.70578 26.4429 0.0332031 23.1461 0.0332031ZM15.5379 17.6649C8.82256 20.3149 2.94754 19.9266 2.41569 16.798C1.88383 13.6693 6.89657 8.985 13.6119 6.33503C20.3273 3.68506 26.2023 4.07331 26.7341 7.20196C27.266 10.3306 22.2532 15.0149 15.5379 17.6649Z" fill="url(#paint0_linear_2994_4194)" stroke="#6B41F6" stroke-width="0.066482" stroke-miterlimit="10"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_2994_4194" x1="14.5752" y1="0.0332031" x2="14.5752" y2="23.9667" gradientUnits="userSpaceOnUse">
      <stop stop-color="#6B41F6"/>
      <stop offset="1" stop-color="#8967F8"/>
    </linearGradient>
    <clipPath id="clip0_2994_4194">
      <rect width="29.1477" height="24" fill="white"/>
    </clipPath>
  </defs>
</svg>
    )
}