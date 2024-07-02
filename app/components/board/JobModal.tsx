import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import BoardNavigation from "@/app/components/board/BoardNavigation";
import ContactsIcon from "@/app/components/icons/Contacts";
import DocsIcon from "@/app/components/icons/Docs";
import ToDoIcon from "@/app/components/icons/ToDo";
import BoltIcon from "@/app/components/icons/BoltIcon";
import CancelIcon from "@/app/components/icons/Cancel";
import JobModalGeneralIcon from "@/app/components/icons/JobModalGeneralIcon";
import GeneralTab from "@/app/components/board/GeneralTabJobModal";
import EmptyFolderIcon from "@/app/components/icons/EmptyFolder";
import LargeContactAvatarIcon from "@/app/components/icons/LargeContactAvatar";
import ToDoListIcon from "@/app/components/icons/ToDoListIcon";
import LargeSparklesIcon from "@/app/components/icons/LargeSparklesIcon";
import EmptyStateJobModal from "@/app/components/board/EmptyStateJobModal"
import { AnimatePresence, motion } from "framer-motion";



const navItems = [
  { name: "General", icon: JobModalGeneralIcon },
  { name: "Docs", icon: DocsIcon },
  { name: "Contacts", icon: ContactsIcon },
  { name: "To-do", icon: ToDoIcon },
  { name: "Insights", icon: BoltIcon },
];

export default function JobModal({ open, config }) {
  const [activeItem, setActiveItem] = useState("General");

  const { handleCloseJobModal, addingJob } = config;

  const fields = [
    {
      label: "Salary",
      name: "salaryFromJobModal",
      placeholder: "$ 60,000",
      type: "text",
    },
    {
      label: "Company URL",
      name: "companyUrlFromJobModal",
      placeholder: "https://jobkitt.com",
      type: "text",
    },
    {
      label: "Post URL",
      name: "postUrlFromJobModal",
      placeholder: "https://linkedin.com/jobs",
      type: "text",
    },
    {
      label: "Location",
      name: "jobLocationFromJobModal",
      placeholder: "Remote or say San F.",
      type: "text",
    },
  ];

  return (
    <AnimatePresence>
    <Dialog className="relative z-10" open={open} onClose={() => {}}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }} 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center text-center sm:items-center sm:p-0">
          <DialogPanel
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative transform overflow-y-scroll min-w-max rounded-[16px] bg-white py-[24px] px-[32px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-[18px] font-[600] text-jkitt-dark-500">
                  Add a job
                </h1>
                <div onClick={handleCloseJobModal} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                  <CancelIcon />
                </div>
              </div>

              <div className="mb-[32px]">
                <BoardNavigation
                  navItems={navItems}
                  activeItem={activeItem}
                  setActiveItem={setActiveItem}
                />
              </div>

              {
              activeItem === "General" && 
              <GeneralTab
                fields={fields}
                handleCloseJobModal={handleCloseJobModal}
              />
              }

              
              {
              activeItem === "Docs" && 
              <div className="my-[100px]">
              <EmptyStateJobModal
                headingText="It’s empty here"
                subText="You don’t have any documents."
                actionText="Upload file"
                icon={<EmptyFolderIcon />}
              />
              </div>
              }

              {
              activeItem === "Contacts" && 
              <div className="my-[100px]">
              <EmptyStateJobModal
                headingText="No contacts"
                subText="You don’t have any contacts."
                actionText="Add contact"
                icon={<LargeContactAvatarIcon />}
              />
              </div>
              }

              {
              activeItem === "To-do" && 
              <div className="my-[100px]">
              <EmptyStateJobModal
                headingText="No To-dos"
                subText="You don’t have any to-dos."
                actionText="Create To-do"
                icon={<ToDoListIcon />}
              />
              </div>
              }

              {
              activeItem === "Insights" && 
              <div className="my-[100px]">
              <EmptyStateJobModal
                headingText="No insights"
                subText="They are no insights available yet."
                icon={<LargeSparklesIcon />}
              />
              </div>
              }
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
    </AnimatePresence>
  );
}
