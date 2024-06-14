"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";

import {
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import GetExtension from "./GetExtension";

const main = [
  {
    name: "Dashboard",
    href: "#",
    src: "/assets/icons/dashboard.svg",
    current: true,
  },
  {
    name: "Boards",
    href: "#",
    src: "/assets/icons/boards.svg",
    current: false,
  },
  {
    name: "Calendar",
    href: "#",
    src: "/assets/icons/calendar.svg",
    current: false,
  },
];

const account = [
  {
    name: "Settings",
    href: "#",
    src: "/assets/icons/settings.svg",
    current: true,
  },
  { name: "Help", href: "#", src: "/assets/icons/help.svg", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function JobKittLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [widenSidebar, setWidenSidebar] = useState(false);
  const [display, setDisplay] = useState("block");

    const onAnimationComplete= () => {
      !widenSidebar ? setDisplay("block") : setDisplay("hidden");
    }

    const button = {
      rest: { scale: 1 },
      hover: { scale: 1.1 },
      pressed: { scale: 0.95 }
    };


  return (
    <>
      <div>
        {/* mobile view */}
        <Transition show={sidebarOpen}>
          <Dialog className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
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
                        onClick={() => setSidebarOpen(false)}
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
                    <div className="flex h-16 shrink-0 items-center gap-[11.52px]">
                      <Image
                        className="cursor-pointer"
                        src="/assets/icons/jobkitt_logo.svg"
                        alt="jobkitt"
                        width={30}
                        height={24}
                      />

                      <motion.img
                        onAnimationComplete={onAnimationComplete}
                        className={`cursor-pointer`}
                        src="/assets/icons/jobkitt_font_logo.svg"
                        alt="jobkitt"
                        width={71}
                        height={73}
                      />
                    </div>
                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          <div className="section">
                            <h2 className="mb-[12px] text-[#B5B3BE] font-[500] text-[12px] tracking-[0.36px] leading-[16.8px]">
                              MAIN
                            </h2>
                            <ul className="space-y-[12px]">
                              {main.map(({ src, name }, index) => (
                                <div className="flex gap-[8px]">
                                  <Image
                                    src={src}
                                    alt="jobkitt"
                                    width={24}
                                    height={24}
                                  />
                                  {!widenSidebar && (
                                    <p className="text-[#928E9E] text-[14px] font-[500] leading-[19.6px] cursor-pointer">
                                      {name}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </ul>
                          </div>
                        </li>
                        <li>
                          <div className="section">
                            <h2 className="mb-[12px] text-[#B5B3BE] font-[500] text-[12px] tracking-[0.36px] leading-[16.8px]">
                              ACCOUNT
                            </h2>
                            <ul className="space-y-[12px]">
                              {account.map(({ src, name }, index) => (
                                <div className="flex gap-[8px]">
                                  <Image
                                    src={src}
                                    alt="jobkitt"
                                    width={24}
                                    height={24}
                                  />
                                  {!widenSidebar && (
                                    <p className="text-[#928E9E] text-[14px] font-[500] leading-[19.6px] cursor-pointer">
                                      {name}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </ul>
                          </div>
                        </li>
                        <li className="mt-auto">
                          <div className="top flex gap-[8px] w-full">
                            <div className="flex items-center justify-center text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
                              <p className="w-[20px] h-[20px]">CE</p>
                            </div>
                            <div className="section-wrapper flex justify-between items-center w-full">
                              <div className="section w-full cursor-pointer">
                                <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
                                  Clifford Elegra
                                </p>
                                <p className="text-[12px] font-[500] leading-[19.6px] text-[#928E9E]">
                                  elegaclifford@jobkitt.co
                                </p>
                              </div>
                            </div>
                          </div>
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
        <div
          className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex ${
            !widenSidebar ? "lg:w-72" : "lg:w-[80px]"
          } lg:flex-col`}
        >
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div
            className={`flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white p-[24px] h-full`}
          >
            {/* organiser for sidebar */}
            <motion.div
              className={`flex flex-col justify-between h-full ${
                !widenSidebar && "min-w-[63px]"
              } overflow-hidden`}
            >
              {/* upper content here  */}
              <div>
                <div className="space-y-[24px]">
                  <div className={`flex gap-[11.52px]`}>
                    <Image
                      className="cursor-pointer"
                      src="/assets/icons/jobkitt_logo.svg"
                      alt="jobkitt"
                      width={30}
                      height={24}
                    />

                    {!widenSidebar && (
                      <motion.img
                        onAnimationComplete={onAnimationComplete}
                        className={`cursor-pointer`}
                        src="/assets/icons/jobkitt_font_logo.svg"
                        alt="jobkitt"
                        width={71}
                        height={73}
                        initial={{ opacity: 1, x: 0 }}
                        animate={{
                          opacity: widenSidebar ? 0 : 1,
                          x: widenSidebar ? 20 : 0,
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                  </div>

                  <div className="flex gap-[8px] cursor-pointer items-center">
                    <Image
                      src="/assets/icons/sidebar_plus_icon.svg"
                      alt="jobkitt"
                      width={24}
                      height={24}
                    />
                    {!widenSidebar && (
                      <motion.p
                        className="text-[14px] font-[500] leading-[19.6px]"
                        initial={{ opacity: 1, x: 0 }}
                        animate={{
                          opacity: widenSidebar ? 0 : 1,
                          x: widenSidebar ? 20 : 0,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        Create new
                      </motion.p>
                    )}
                  </div>
                </div>

                <div className="container mt-[48px] space-y-[32px]">
                  <motion.div
                    className="section"
                    initial={{ opacity: 1, x: 0 }}
                    animate={{
                      y: widenSidebar ? -40 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.h2
                      initial={{ opacity: 1, x: 0 }}
                      animate={{
                        opacity: widenSidebar ? 0 : 1,
                        y: widenSidebar ? 10 : 0,
                      }}
                      transition={{ duration: 0.5 }}
                      className="mb-[12px] text-[#B5B3BE] font-[500] text-[12px] tracking-[0.36px] leading-[16.8px]"
                    >
                      MAIN
                    </motion.h2>
                    <ul className="space-y-[12px]">
                      {main.map(({ src, name }, index) => (
                        <div className="flex gap-[8px]">
                          <Image
                            src={src}
                            alt="jobkitt"
                            width={24}
                            height={24}
                            className="cursor-pointer"
                          />
                          {!widenSidebar && (
                            <motion.p
                              className="text-[#928E9E] text-[14px] font-[500] leading-[19.6px] cursor-pointer"
                              initial={{ opacity: 1, y: 0 }}
                              animate={{
                                opacity: widenSidebar ? 0 : 1,
                                y: widenSidebar ? -10 : 0,
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              {name}
                            </motion.p>
                          )}
                        </div>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div
                    className="section"
                    initial={{ opacity: 1, x: 0 }}
                    animate={{
                      y: widenSidebar ? -40 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.h2
                      initial={{ opacity: 1, x: 0 }}
                      animate={{
                        opacity: widenSidebar ? 0 : 1,
                        y: widenSidebar ? 10 : 0,
                      }}
                      transition={{ duration: 0.5 }}
                      className="mb-[12px] text-[#B5B3BE] font-[500] text-[12px] tracking-[0.36px] leading-[16.8px]"
                    >
                      ACCOUNT
                    </motion.h2>
                    <ul className="space-y-[12px]">
                      {account.map(({ src, name }, index) => (
                        <div className="flex gap-[8px]">
                          <Image
                            src={src}
                            alt="jobkitt"
                            width={24}
                            height={24}
                            className="cursor-pointer"
                          />
                          {!widenSidebar && (
                            <motion.p
                              className="text-[#928E9E] text-[14px] font-[500] leading-[19.6px] cursor-pointer"
                              initial={{ opacity: 1, y: 0 }}
                              animate={{
                                opacity: widenSidebar ? 0 : 1,
                                y: widenSidebar ? -10 : 0,
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              {name}
                            </motion.p>
                          )}
                        </div>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>

              {/* put lower content here */}
              <div>
                {!widenSidebar && (
                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{
                      opacity: widenSidebar ? 0 : 1,
                      y: widenSidebar ? 20 : 0,
                    }}
                    transition={{ duration: 0.1 }}
                    className="mb-[24px]"
                  >
                    <GetExtension />
                  </motion.div>
                )}

                {!widenSidebar ? (
                  <div className="top flex gap-[8px] w-full">
                    <div className="flex items-center justify-center text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
                      <p className="w-[20px] h-[20px]">CE</p>
                    </div>
                    <div className="section-wrapper flex justify-between items-center w-full">
                      <motion.div
                        initial={{ opacity: 1, y: 0 }}
                        animate={{
                          opacity: widenSidebar ? 0 : 1,
                          y: widenSidebar ? 20 : 0,
                        }}
                        transition={{ duration: 0.1 }}
                        className="section w-full cursor-pointer"
                      >
                        <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
                          Clifford Elegra
                        </p>
                        <p className="text-[12px] font-[500] leading-[19.6px] text-[#928E9E]">
                          elegaclifford@jobkitt.co
                        </p>
                      </motion.div>
                       <motion.div 
                        variants={button}
                        initial="rest"
                        whileHover="hover"
                        whileTap="pressed"
                        >   
                          <Image
                            alt="layout toggler"
                            width={24}
                            height={25}
                            src="assets/icons/layout_toggler.svg"
                            className="cursor-pointer"
                            onClick={() => setWidenSidebar(true)}
                          />
                      </motion.div>
                    </div>
                  </div>
                ) : (
                  <div className="top flex flex-col gap-[24px] justify-start items-start w-full">
                    <div className="flex items-center justify-center text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
                      <p className="w-[20px] h-[20px]">CE</p>
                      </div> 
                    <motion.div 
                    variants={button}
                    initial="rest"
                    whileHover="hover"
                    whileTap="pressed"
                    >   
                      <Image
                        alt="layout toggler"
                        width={24}
                        height={25}
                        src="assets/icons/layout_toggler.svg"
                        className="cursor-pointer"
                        onClick={() => setWidenSidebar(false)}
                      />
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        <div
          className={`${
            widenSidebar ? "" : "lg:pl-72"
          } h-screen transition-all duration-300`}
        >
          <div className="lg:hidden sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className={`flex gap-[11.52px]`}>
              <Image
                className="cursor-pointer"
                src="/assets/icons/jobkitt_logo.svg"
                alt="jobkitt"
                width={30}
                height={24}
              />

              <motion.div 
                onAnimationComplete={onAnimationComplete}
                initial={{ opacity: 1, x: 0 }}
                animate={{
                  opacity: widenSidebar ? 0 : 1,
                  x: widenSidebar ? 20 : 0,
                }}
                transition={{ duration: 0.5 }}
              >
              <Image
                className={`cursor-pointer`}
                src="/assets/icons/jobkitt_font_logo.svg"
                alt="jobkitt"
                width={71}
                height={73}
              />
              </motion.div>
            </div>
          </div>
          <main className="min-w-full min-h-full bg-indigo-600 p-[40px] lg:p-[128px]">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
