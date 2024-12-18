"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import GetExtension from "@/app/components/shared/GetExtension";
import GrayPlusIcon from "@/app/components/icons/GrayPlusIcon";
import BriefCaseIcon from "@/app/components/icons/BriefCaseIcon";
import ResumeBuilderIcon from "@/app/components/icons/ResumeBuilderIcon";
import CoverLetterGeneratorIcon from "@/app/components/icons/CoverLetterGeneratorIcon";
import ProfileBuilderIcon from "@/app/components/icons/ProfileBuilderIcon";
import SettingsIcon from "@/app/components/icons/SettingsIcon";
import SingleEllipse from "@/app/components/icons/SingleEllipse";
import VersionAndCopyright from "@/app/components/shared/VersionAndCopyright";
import CreateBoardModal from "@/app/components/shared/CreateBoardModal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { firestore } from "@/firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import useUser from "@/app/hooks/useUser";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useKanban } from "@/app/context/KanbanContext";
import { parseISO, compareDesc, formatISO } from "date-fns";
import _ from "lodash";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import Pencil from "@/app/components/icons/Pencil";
import DeleteBasket from "@/app/components/icons/DeleteBasket";

const boardNameSchema = z.object({
  boardName: z.string().nonempty({ message: "Board name can't be empty" }),
});

export const renameBoardSchema = z.object({
  renameBoard: z.string().min(2, { message: "Must be at least 2 characters" }),
});

const initialBoardMappings = {
  columns: {
    "column-1": {
      id: "column-1",
      title: "Catalogue",
      icon: "Catalogue",
      jobIds: [],
    },
    "column-2": {
      id: "column-2",
      title: "Applied",
      icon: "Applied",
      jobIds: [],
    },
    "column-3": {
      id: "column-3",
      title: "Interview",
      icon: "Interview",
      jobIds: [],
    },
    "column-4": {
      id: "column-4",
      title: "Offers",
      icon: "Offers",
      jobIds: [],
    },
    "column-5": {
      id: "column-5",
      title: "Rejected",
      icon: "Rejected",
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
  const [creatingBoard, setCreatingBoard] = useState(false);
  const [allBoards, setAllBoards] = useState([]);
  const [openCreateBoardModal, setOpenCreateBoardModal] = useState(false);
  const [boardToManage, setBoardToManage] = useState({});
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(boardNameSchema),
  });

  const { user } = useUser();

  const router = useRouter();
  const {
    setSelectedSidebar,
    selectedSidebar,
    setBasicInputModalConfig,
    handleOpenBasicInputModal,
    handleCloseBasicInputModal,
    setConfirmationModalConfig,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
  } = useKanban();

  const [loadingRename, setLoadingRename] = useState(false);
  const [deletingBoard, setDeletingBoard] = useState(false);

  const {
    register: registerRenameBoard,
    handleSubmit: handleSubmitRenameBoard,
    formState: { errors: renameBoardErrors },
  } = useForm({
    resolver: zodResolver(renameBoardSchema),
    mode: "onSubmit",
  });

  const handleRenameBoard = async (data) => {
    let originalBoards;
    try {
      setLoadingRename(true);
      const newName = data.renameBoard;
      const boardId = boardToManage.id;

      // Step 1: Update the state
      originalBoards = [...allBoards]; // Save the original state in case of an error
      setAllBoards((prevBoards) =>
        prevBoards.map((board) =>
          board.id === boardId ? { ...board, name: newName } : board
        )
      );

      // Step 2: Update the database
      const boardRef = doc(firestore, "boards", boardId);
      await updateDoc(boardRef, {
        name: newName,
      });

      console.log(`Board ${boardId} renamed to ${newName}`);
      toast.success("Rename successful");
      handleCloseBasicInputModal();
    } catch (error) {
      console.error("Error renaming board: ", error);
      setAllBoards(originalBoards);
      toast.error("Something went wrong");
    } finally {
      console.log("Rename board operation completed.");
      setLoadingRename(false);
    }
  };

  const handleDeleteBoard = async () => {
    let originalBoards;
    try {
      setDeletingBoard(true);
      const boardId = boardToManage.id;
      originalBoards = [...allBoards];
      setAllBoards((prevBoards) =>
        prevBoards.filter((board) => board.id !== boardId)
      );

      const boardRef = doc(firestore, "boards", boardId);
      await deleteDoc(boardRef);

      // Since setState is async, use the updated state for navigation
      const remainingBoards = originalBoards.filter(
        (board) => board.id !== boardId
      );
      const lastActiveBoard = remainingBoards.sort((a, b) =>
        compareDesc(parseISO(a.lastActive), parseISO(b.lastActive))
      )[0];

      console.log("Last active: ", lastActiveBoard);

      /* 
    TO DO: Handle relationshipt deletions from other collections
    ?? Delete associated assets.
    
    */

      const userDocRef = doc(firestore, "users", user?.uid);

      await updateDoc(userDocRef, {
        boards: arrayRemove(boardId),
      });

      handleCloseConfirmModal();
      toast.success("Board deleted successfully");
      if (lastActiveBoard) {
        setSelectedSidebar(lastActiveBoard.name);
        router.push(`/boards/${lastActiveBoard.id}`);
      } else if (remainingBoards.length > 0) {
        setSelectedSidebar(remainingBoards[0].name);
        router.push(`/boards/${remainingBoards[0].id}`);
      }
    } catch (error) {
      console.error("Error deleting board: ", error);
      toast.error("Something went wrong");
      setAllBoards(originalBoards);
    } finally {
      console.log("Delete board operation completed.");
      setDeletingBoard(false);
    }
  };

  const basicInputModalConfig = {
    title: `Rename ${_.capitalize(boardToManage.name)}`,
    cancelText: "Cancel",
    okText: "Rename",
    handleOk: (data) => handleRenameBoard(data),
    register: registerRenameBoard,
    handleSubmit: handleSubmitRenameBoard,
    errors: renameBoardErrors,
    loading: loadingRename,
    fields: [
      {
        type: "text",
        label: "New name",
        name: "renameBoard",
        placeholder: "new name here",
      },
    ],
  };

  const confirmationModalConfig = {
    title: `Delete ${boardToManage.name}`,
    subtext:
      "By deleting this board you will lose of all the jobs contained within it. Would you like to proceed?",
    cancelText: "Cancel",
    okText: "Yes, Delete",
    loading: deletingBoard,
    handleOk: () => handleDeleteBoard(),
  };

  useEffect(() => {
    setBasicInputModalConfig((prevConfig) => ({
      ...prevConfig,
      errors: renameBoardErrors,
      loading: loadingRename,
      title: `Rename ${_.capitalize(boardToManage.name)}`,
    }));
  }, [renameBoardErrors, loadingRename, boardToManage]);

  useEffect(() => {
    setConfirmationModalConfig((prev) => ({
      ...prev,
      loading: deletingBoard,
      title: `Delete ${boardToManage.name}`,
    }));
  }, [deletingBoard]);

  const main = [
    {
      name: "Resume builder",
      href: "#",
      current: true,
      icon: ResumeBuilderIcon,
      onClick: () => {
        setSelectedSidebar("Resume builder");
        router.push("/resume-builder");
      },
    },
    {
      name: "Cover letter builder",
      href: "#",
      current: false,
      icon: CoverLetterGeneratorIcon,
      onClick: () => {
        setSelectedSidebar("Cover letter builder");
        router.push("/cover-letter");
      },
    },
    /* 
    {
    name: "Profile builder",
    href: "#",
    current: false,
    icon: ProfileBuilderIcon,
    onClick: () => {
      setSelectedSidebar("Profile builder")
      router.push("/profile-builder");
    }
  }, */
    {
      name: "Settings",
      href: "#",
      current: false,
      icon: SettingsIcon,
      onClick: () => {
        setSelectedSidebar("Settings");
        router.push("/settings");
      },
    },
  ];

  const handleOpenCreateBoardModal = () => {
    setSidebarOpen(false);
    setOpenCreateBoardModal(true);
  };

  const updateLastActiveBoard = async (boardId) => {
    try {
      const boardRef = doc(firestore, "boards", boardId);
      await updateDoc(boardRef, {
        lastActive: formatISO(new Date()),
      });
    } catch (error) {
      console.error("Error updating last active board: ", error);
    }
  };

  const fetchBoards = async (initialLoad = true) => {
    try {
      const boardsCollection = collection(firestore, "boards");
      const boardsSnapshot = await getDocs(boardsCollection);

      const boards = boardsSnapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        icon: BriefCaseIcon,
        lastActive: doc.data().lastActive ? doc.data().lastActive : null,
        onClick: async () => {
          const boardId = doc.id;
          setSelectedSidebar(doc.data().name);
          await updateLastActiveBoard(boardId);
          router.push(`/boards/${boardId}`);
        },
      }));

      boards.sort((a, b) => {
        if (a.lastActive && b.lastActive) {
          return compareDesc(parseISO(a.lastActive), parseISO(b.lastActive));
        } else if (a.lastActive) {
          return -1;
        } else if (b.lastActive) {
          return 1;
        } else {
          return 0;
        }
      });

      // Push to the latest active board
      if (initialLoad) {
        if (boards.length > 0) {
          const latestBoard = boards[0];
          setSelectedSidebar(latestBoard.name);
          router.push(`/boards/${latestBoard.id}`);
        } else if (boards.length === 1) {
          const onlyBoard = boards[0];
          setSelectedSidebar(onlyBoard.name);
          router.push(`/boards/${onlyBoard.id}`);
        }
      }

      console.log(boards);
      return boards;
    } catch (error) {
      console.error("Error fetching boards: ", error);
      return [];
    }
  };

  const handleCreateNewBoard = async (data) => {
    try {
      setCreatingBoard(true);
      const { boardName } = data;

      // Reference to the boards collection
      const boardsCollection = collection(firestore, "boards");

      // Data to be written to the new board document
      const newBoardData = {
        name: boardName,
        userId: user?.uid,
        createdDate: formatISO(new Date()),
        lastActive: formatISO(new Date()),
        jobIds: [],
        boardMappings: initialBoardMappings,
      };

      // Add the new board document to Firestore
      const docRef = await addDoc(boardsCollection, newBoardData);

      const userDocRef = doc(firestore, "users", user?.uid);

      await updateDoc(userDocRef, {
        boards: arrayUnion(docRef.id),
      });

      // Log and return the ID of the newly created board
      console.log("new id: ", docRef.id);
      toast.success("Created a new board!");
      setOpenCreateBoardModal(false);
      const boards = await fetchBoards(false);
      setAllBoards(boards);
      setSelectedSidebar(boardName);
      router.push(`/boards/${docRef.id}`);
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

  /* useEffect(() => {
    const fetchBoardData = async () => {
      const boards = await fetchBoards(true);
      setAllBoards(boards);
    };

    fetchBoardData();
  }, []); */

  const boardManagementOptions = [
    {
      label: "Rename",
      icon: Pencil,
      styles: "text-jkitt-dark-200",
      onClick: () => {
        setSidebarOpen(false);
        handleOpenBasicInputModal(basicInputModalConfig);
      },
    },
    {
      label: "Delete list",
      icon: DeleteBasket,
      styles: "text-jkitt-flame-100",
      onClick: () => {
        setSidebarOpen(false);
        handleOpenConfirmModal(confirmationModalConfig);
      },
    },
  ];

  const handleManageBoard = (data) => {
    setBoardToManage(data);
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
                              {main.map(
                                ({ name, icon: Icon, onClick }, index) => (
                                  <div
                                    className={`flex gap-[8px] p-[8px] ${
                                      selectedSidebar === name &&
                                      "bg-jkitt-purple-50"
                                    } rounded-[12px] cursor-pointer`}
                                    onClick={onClick}
                                  >
                                    <Icon selected={selectedSidebar === name} />
                                    <p
                                      className={`${
                                        selectedSidebar === name &&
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

                        {/* MOBILE: Current location of boards UI sidebar, turn on when you are back to this feature */}
                        {/* <li>
                          <div className="section">
                            <div className="flex items-center justify-between mb-[12px] p-[8px] text-jkitt-dark-500 font-[700] text-[14px] tracking-[0.36px] leading-[16.8px]">
                              <span>Job Boards</span>
                              <div 
                              onClick={handleOpenCreateBoardModal}
                              className="cursor-pointer"
                                >
                                <GrayPlusIcon />
                              </div>
                            </div>
                            <ul className="space-y-[12px] min-h-[350px] max-h-[350px] overflow-scroll">
                              {allBoards.map(
                                ({ name, icon: Icon, id, onClick }, index) => (
                                  <div className="flex items-center w-full">
                                      <div
                                        key={index}
                                        className={`flex gap-[8px] p-[8px] items-center ${
                                          selectedSidebar === name && "bg-jkitt-purple-50"
                                        } rounded-[12px] cursor-pointer w-full`}
                                      >
                                        <div onClick={onClick} className="flex items-center gap-[8px] w-[90%]">
                                            <Icon selected={selectedSidebar === name} />
                                            <p
                                              className={`${
                                                selectedSidebar === name &&
                                                "text-jkitt-purple-500"
                                              } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full`}
                                            >
                                              {_.capitalize(name)}
                                            </p>
                                        </div>

                                        <div className="mt-1">
                                          <OptionsDropdown
                                            options={boardManagementOptions}
                                            trigger={<SingleEllipse />}
                                            higlightTrigger={false}
                                            triggerHandler={() => handleManageBoard({name, id})}
                                          />
                                        </div>

                                      </div>

                                      

                                  </div>
                                )
                              )}
                            </ul>
                          </div>
                        </li> */}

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
                      {main.map(({ name, icon: Icon, onClick }, index) => (
                        <div
                          key={index}
                          className={`flex gap-[8px] p-[8px] items-center ${
                            selectedSidebar === name &&
                            !widenSidebar &&
                            "bg-jkitt-purple-50"
                          } rounded-[12px] cursor-pointer`}
                          onClick={onClick}
                        >
                          <Icon selected={selectedSidebar === name} />
                          {!widenSidebar && (
                            <motion.p
                              className={`${
                                selectedSidebar === name &&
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
                  <motion.div
                    className="section"
                    initial={{ opacity: 1, x: 0 }}
                    animate={{
                      y: widenSidebar ? -40 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* DESKTOP: Current location of boards UI sidebar, turn on when you are back to this feature */}

                    {/* <motion.div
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
                        onClick={handleOpenCreateBoardModal}
                        className="cursor-pointer"
                      >
                        <GrayPlusIcon />
                      </div>
                    </motion.div> */}

                    {/* <ul className="space-y-[12px] max-h-[350px] min-h-[350px] overflow-y-scroll">
                      {allBoards.map(({name, icon: Icon, onClick, id }, index) => (
                            <div
                              key={index}
                              className={`flex w-full gap-[8px] p-[8px] items-center -z-1 ${
                                selectedSidebar === name &&
                                !widenSidebar &&
                                "bg-jkitt-purple-50"
                              } rounded-[12px] cursor-pointer`}
                            >
                              <div onClick={onClick} className="flex gap-[8px] items-center w-[90%]">
                              <Icon selected={selectedSidebar === name} />
                              {!widenSidebar && (
                                <motion.p
                                  className={`${
                                    selectedSidebar === name &&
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
                                  {_.capitalize(name)}
                                </motion.p>
                              )}
                              </div>

                              {!widenSidebar && (
                                  <div className="mt-1">
                                    <OptionsDropdown
                                      options={boardManagementOptions}
                                      trigger={<SingleEllipse />}
                                      higlightTrigger={false}
                                      orientation="left"
                                      triggerHandler={() => handleManageBoard({name, id})}
                                    />
                                  </div>
                              )}
                            </div>      
                      ))}
                    </ul> */}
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
                  opacity: 1,
                  x: 0,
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
          <main className="min-w-full min-h-full bg-white p-[40px] lg:px-[128px] lg:py-[64px]">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
