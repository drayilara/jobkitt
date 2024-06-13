'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from '@headlessui/react';

import {
  Bars3Icon,
  CalendarIcon,
  ChartPieIcon,
  Cog6ToothIcon,
  DocumentDuplicateIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import GetExtension from './GetExtension';

const navigation = [
  { name: 'Dashboard', href: '#', icon: HomeIcon, current: true },
  { name: 'Team', href: '#', icon: UsersIcon, current: false },
  { name: 'Projects', href: '#', icon: FolderIcon, current: false },
  { name: 'Calendar', href: '#', icon: CalendarIcon, current: false },
  { name: 'Documents', href: '#', icon: DocumentDuplicateIcon, current: false },
  { name: 'Reports', href: '#', icon: ChartPieIcon, current: false },
];
const teams = [
  { id: 1, name: 'Heroicons', href: '#', initial: 'H', current: false },
  { id: 2, name: 'Tailwind Labs', href: '#', initial: 'T', current: false },
  { id: 3, name: 'Workcation', href: '#', initial: 'W', current: false },
];

const main = [
  {
    name: 'Dashboard',
    href: '#',
    src: '/assets/icons/dashboard.svg',
    current: true,
  },
  {
    name: 'Boards',
    href: '#',
    src: '/assets/icons/boards.svg',
    current: false,
  },
  {
    name: 'Calendar',
    href: '#',
    src: '/assets/icons/calendar.svg',
    current: false,
  },
];

const account = [
  {
    name: 'Settings',
    href: '#',
    src: '/assets/icons/settings.svg',
    current: true,
  },
  { name: 'Help', href: '#', src: '/assets/icons/help.svg', current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function JobKittLayout({ children }) {
  const [sidebar_open, set_sidebar_open] = useState(false);

  return (
    <>
      <div>
        <Transition show={sidebar_open}>
          <Dialog
            className="relative z-50 lg:hidden"
            onClose={set_sidebar_open}
          >
            <TransitionChild
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-gray-900/80" />
            </TransitionChild>

            <div className="fixed inset-0 flex">
              <TransitionChild
                enter="transition ease-in-out duration-300 transform"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <DialogPanel className="relative mr-16 flex w-full max-w-xs flex-1">
                  <TransitionChild
                    enter="ease-in-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                      <button
                        type="button"
                        className="-m-2.5 p-2.5"
                        onClick={() => set_sidebar_open(false)}
                      >
                        <span className="sr-only">Close sidebar</span>
                        <XMarkIcon
                          className="h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </TransitionChild>
                  {/* Sidebar component, swap this element with another sidebar if you like */}
                  <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
                    <div className="flex h-16 shrink-0 items-center">
                      <img
                        className="h-8 w-auto"
                        src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600"
                        alt="Your Company"
                      />
                    </div>
                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          <ul role="list" className="-mx-2 space-y-1">
                            {navigation.map((item) => (
                              <li key={item.name}>
                                <a
                                  href={item.href}
                                  className={classNames(
                                    item.current
                                      ? 'bg-gray-50 text-indigo-600'
                                      : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600',
                                    'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                  )}
                                >
                                  <item.icon
                                    className={classNames(
                                      item.current
                                        ? 'text-indigo-600'
                                        : 'text-gray-400 group-hover:text-indigo-600',
                                      'h-6 w-6 shrink-0'
                                    )}
                                    aria-hidden="true"
                                  />
                                  {item.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li>
                          <div className="text-xs font-semibold leading-6 text-gray-400">
                            Your teams
                          </div>
                          <ul role="list" className="-mx-2 mt-2 space-y-1">
                            {teams.map((team) => (
                              <li key={team.name}>
                                <a
                                  href={team.href}
                                  className={classNames(
                                    team.current
                                      ? 'bg-gray-50 text-indigo-600'
                                      : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600',
                                    'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                  )}
                                >
                                  <span
                                    className={classNames(
                                      team.current
                                        ? 'border-indigo-600 text-indigo-600'
                                        : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-indigo-600',
                                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
                                    )}
                                  >
                                    {team.initial}
                                  </span>
                                  <span className="truncate">{team.name}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li className="mt-auto">
                          <a
                            href="#"
                            className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
                          >
                            <Cog6ToothIcon
                              className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-indigo-600"
                              aria-hidden="true"
                            />
                            Settings
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </Dialog>
        </Transition>

        {/* Static sidebar for desktop */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white p-[24px] h-full">
            {/* organiser for sidebar */}
            <div className="flex flex-col items-between justify-start h-full">
              {/* upper content here  */}
              <div className="mb-[500px]">
                <div className="space-y-[24px]">
                  <Image
                    src="/assets/icons/jobkitt_logo.svg"
                    alt="jobkitt"
                    width={111}
                    height={24}
                  />

                  <div className="flex gap-[8px]">
                    <Image
                      src="/assets/icons/sidebar_plus_icon.svg"
                      alt="jobkitt"
                      width={24}
                      height={24}
                    />
                    <p>Create new</p>
                  </div>
                </div>

                <div className="container mt-[48px] space-y-[32px]">
                  <div className="section">
                    <h2 className="mb-[12px]">MAIN</h2>
                    <ul className="space-y-[12px]">
                      {main.map(({ src, name }, index) => (
                        <div className="flex gap-[8px]">
                          <Image
                            src={src}
                            alt="jobkitt"
                            width={24}
                            height={24}
                          />
                          <p>{name}</p>
                        </div>
                      ))}
                    </ul>
                  </div>
                  <div className="section">
                    <h2 className="mb-[12px]">ACCOUNT</h2>
                    <ul className="space-y-[12px]">
                      {account.map(({ src, name }, index) => (
                        <div className="flex gap-[8px]">
                          <Image
                            src={src}
                            alt="jobkitt"
                            width={24}
                            height={24}
                          />
                          <p>{name}</p>
                        </div>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* put lower content here */}
              <div>
                <div className="mb-[24px]">
                  <GetExtension />
                </div>

                <div className="top flex gap-[8px] w-full">
                  <p className="text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
                    CE
                  </p>
                  <div className="section-wrapper flex justify-between items-center w-full">
                    <div className="section w-full">
                      <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
                        Clifford Elegra
                      </p>
                      <p className="text-[12px] font-[500] leading-[19.6px] text-[#928E9E]">
                        elegaclifford@jobkitt.co
                      </p>
                    </div>
                    <Image
                      alt="layout toggler"
                      width={24}
                      height={25}
                      src="assets/icons/layout_toggler.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:pl-72">
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 bg-white px-4 sm:gap-x-6 sm:px-6 lg:px-8">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
              onClick={() => set_sidebar_open(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Separator */}
            <div
              className="h-6 w-px bg-gray-200 lg:hidden"
              aria-hidden="true"
            />
          </div>

          <main className="py-10">
            <div className="px-4 sm:px-6 lg:px-8">{children}</div>
          </main>
        </div>
      </div>
    </>
  );
}
