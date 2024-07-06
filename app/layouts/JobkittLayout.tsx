"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { KanbanProvider } from "@/app/context/KanbanContext";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import GetExtension from "@/app/components/shared/GetExtension";
import GrayPlusIcon from "@/app/components/icons/GrayPlusIcon";
import BriefCaseIcon from "@/app/components/icons/BriefCaseIcon";
import ResumeBuilderIcon from "@/app/components/icons/ResumeBuilderIcon";
import CoverLetterGeneratorIcon from "@/app/components/icons/CoverLetterGeneratorIcon";
import ProfileBuilderIcon from "@/app/components/icons/ProfileBuilderIcon";
import SettingsIcon from "@/app/components/icons/SettingsIcon";
import VersionAndCopyright from "@/app/components/shared/VersionAndCopyright";
import CreateBoardModal from "@/app/components/shared/CreateBoardModal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { firestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import useUser from "@/app/hooks/useUser";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const boardNameSchema = z.object({
  boardName: z.string().nonempty({ message: "Board name can't be empty" }),
});

const main = [
  {
    name: "Resume builder",
    href: "#",
    current: true,
    icon: ResumeBuilderIcon,
  },
  {
    name: "Cover letter generator",
    href: "#",
    current: false,
    icon: CoverLetterGeneratorIcon,
  },
  {
    name: "Profile builder",
    href: "#",
    current: false,
    icon: ProfileBuilderIcon,
  },
  {
    name: "Settings",
    href: "#",
    current: false,
    icon: SettingsIcon,
  },
];

const boards = [
  {
    name: "Boards",
    href: "#",
    current: true,
    icon: BriefCaseIcon,
  },
];

const initialBoardMappings = {
  columns: {
    "column-1": {
      id: "column-1",
      title: "Catalogue",
      icon: "WishListJobs",
      jobIds: [],
    },
    "column-2": {
      id: "column-2",
      title: "Applied",
      icon: "AppliedJobs",
      jobIds: [],
    },
    "column-3": {
      id: "column-3",
      title: "Interview",
      icon: "InterviewJobs",
      jobIds: [],
    },
    "column-4": {
      id: "column-4",
      title: "Offers",
      icon: "OffersJobs",
      jobIds: [],
    },
    "column-5": {
      id: "column-5",
      title: "Rejected",
      icon: "RejectedJobs",
      jobIds: [],
    },
  },
  jobs: {},
  columnOrder: ["column-1", "column-2", "column-3", "column-4", "column-5"],
};

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function JobKittLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [widenSidebar, setWidenSidebar] = useState(true);
  const [display, setDisplay] = useState("block");
  const [selected, setSelected] = useState("Boards");
  const [creatingBoard, setCreatingBoard] = useState(false);
  const [openCreateBoardModal, setOpenCreateBoardModal] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(boardNameSchema),
  });
  const { user, error } = useUser();
  const router = useRouter();

  console.log("Error: ", error);

  const handleCreateNewBoard = async (data) => {
    try {
      setCreatingBoard(true);
      const { boardName } = data;

      // Reference to the boards collection
      const boardsCollection = collection(firestore, "boards");

      // Data to be written to the new board document
      const newBoardData = {
        name: boardName,
        userId: user?.uid || "dummyId",
        createdDate: serverTimestamp(),
        lastActive: serverTimestamp(),
        jobIds: [],
        boardMappings: initialBoardMappings,
      };

      // Add the new board document to Firestore
      const docRef = await addDoc(boardsCollection, newBoardData);

      // Log and return the ID of the newly created board
      console.log("new id: ", docRef.id);
      toast.success("Created a new board!");
      setOpenCreateBoardModal(false);
      router.replace(`/boards/${docRef.id}`)
    } catch (error) {
      console.error("Error adding new board: ", error);
      toast.error("Could not create the board");
    } finally {
      // Ensure the loading state is set to false
      setCreatingBoard(false);
    }
  };

  const createBoardModalConfig = {
    title: "Create a board",
    cancelText: "Cancel",
    okText: "Create",
    handleOk: (data) => {
      handleCreateNewBoard(data);
    },
    handleCancel: () => {
      setOpenCreateBoardModal(false);
    },
    fields: [
      {
        label: "Board name",
        name: "boardName",
        placeholder: "Enter your board name",
        type: "text",
      },
    ],
    register,
    handleSubmit,
    errors,
    loading: creatingBoard,
  };

  const onAnimationComplete = () => {
    !widenSidebar ? setDisplay("block") : setDisplay("hidden");
  };

  const button = {
    rest: { scale: 1 },
    hover: { scale: 1.1 },
    pressed: { scale: 0.95 },
  };

  return (
    <>
      <CreateBoardModal
        open={openCreateBoardModal}
        config={createBoardModalConfig}
      />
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

                      <Image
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
                            <ul className="space-y-[12px]">
                              {main.map(({ src, name, icon: Icon }, index) => (
                                <div
                                  className={`flex gap-[8px] p-[8px] ${
                                    selected === name && "bg-jkitt-purple-50"
                                  } rounded-[12px] cursor-pointer`}
                                  onClick={() => setSelected(name)}
                                >
                                  <Icon selected={selected === name} />
                                  <p
                                    className={`${
                                      selected === name &&
                                      "text-jkitt-purple-500"
                                    } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full`}
                                  >
                                    {name}
                                  </p>
                                </div>
                              ))}
                            </ul>
                          </div>
                        </li>
                        <li>
                          <div className="section">
                            <div className="flex items-center justify-between mb-[12px] p-[8px] text-jkitt-dark-500 font-[700] text-[14px] tracking-[0.36px] leading-[16.8px]">
                              <span>Job Boards</span>
                              <div className="cursor-pointer">
                                <GrayPlusIcon />
                              </div>
                            </div>
                            <ul className="space-y-[12px]">
                              {boards.map(
                                ({ name, icon: Icon }, index) => (
                                  <div
                                    onClick={() => setSelected(name)}
                                    key={index}
                                    className={`flex gap-[8px] p-[8px] items-center ${
                                      selected === name && "bg-jkitt-purple-50"
                                    } rounded-[12px] cursor-pointer`}
                                  >
                                    <Icon selected={selected === name} />
                                    <p
                                      className={`${
                                        selected === name &&
                                        "text-jkitt-purple-500"
                                      } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full`}
                                    >
                                      {name}
                                    </p>
                                  </div>
                                )
                              )}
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
                          <VersionAndCopyright />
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
          className={`hidden lg:fixed lg:inset-y-0 lg:flex ${
            !widenSidebar ? "lg:w-72" : "lg:w-[80px]"
          } lg:flex-col`}
        >
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div
            className={`flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-jkitt-neutral-200 p-[24px] h-full`}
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
                    <ul className="space-y-[12px]">
                      {main.map(({ name, icon: Icon }, index) => (
                        <div
                          key={index}
                          className={`flex gap-[8px] p-[8px] items-center ${
                            selected === name &&
                            !widenSidebar &&
                            "bg-jkitt-purple-50"
                          } rounded-[12px] cursor-pointer`}
                          onClick={() => setSelected(name)}
                        >
                          <Icon selected={selected === name} />
                          {!widenSidebar && (
                            <motion.p
                              className={`${
                                selected === name && "text-jkitt-purple-500"
                              } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full`}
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
                    <motion.div
                      initial={{ opacity: 1, x: 0 }}
                      animate={{
                        opacity: widenSidebar ? 0 : 1,
                        y: widenSidebar ? 10 : 0,
                      }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center justify-between mb-[12px] p-[8px] text-jkitt-dark-500 font-[700] text-[14px] tracking-[0.36px] leading-[16.8px]"
                    >
                      <span>Job Boards</span>
                      <div
                        onClick={() => setOpenCreateBoardModal(true)}
                        className="cursor-pointer"
                      >
                        <GrayPlusIcon />
                      </div>
                    </motion.div>
                    <ul className="space-y-[12px]">
                      {boards.map(({name, icon: Icon }, index) => (
                        <div
                          onClick={() => setSelected(name)}
                          key={index}
                          className={`flex gap-[8px] p-[8px] items-center ${
                            selected === name &&
                            !widenSidebar &&
                            "bg-jkitt-purple-50"
                          } rounded-[12px] cursor-pointer`}
                        >
                          <Icon selected={selected === name} />
                          {!widenSidebar && (
                            <motion.p
                              className={`${
                                selected === name &&
                                !widenSidebar &&
                                "text-jkitt-purple-500"
                              } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full`}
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
                {/* Extension logic */}

                {/* {!widenSidebar && (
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
                )} */}

                {!widenSidebar ? (
                  <div>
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
                            src="/assets/icons/layout_toggler.svg"
                            className="cursor-pointer"
                            onClick={() => setWidenSidebar(true)}
                          />
                        </motion.div>
                      </div>
                    </div>
                    <VersionAndCopyright />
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
                        src="/assets/icons/layout_toggler.svg"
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

          <KanbanProvider>
            <main className="min-w-full min-h-full bg-white p-[40px] lg:px-[128px] lg:py-[64px]">
              {children}
            </main>
          </KanbanProvider>
        </div>
      </div>
    </>
  );
}
