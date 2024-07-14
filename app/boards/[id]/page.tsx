"use client";
import Breadcrumb from "@/app/components/board/Breadcrumb";
import Button from "@/app/components/shared/Button";
import BoardNavigation from "@/app/components/board/BoardNavigation";
import Search from "@/app/components/shared/Search";
import Filter from "@/app/components/shared/Filter";
import KanbanBoard from "@/app/components/board/Kanban";
import ConfirmationModal from "@/app/components/shared/ConfirmationModal";
import BasicInputModal from "@/app/components/shared/BasicInputModal";
import { useKanban } from "@/app/context/KanbanContext";
import BoardSlate from "@/app/components/icons/BoardSlate";
import ContactsIcon from "@/app/components/icons/Contacts";
import DocsIcon from "@/app/components/icons/Docs";
import ToDoIcon from "@/app/components/icons/ToDo";
import MetricsIcon from "@/app/components/icons/Metrics";
import JobModal from "@/app/components/board/JobModal";
import AggregateDocs from "@/app/components/board/AggregateDocs";
import AggregateContacts from "@/app/components/board/AggregateContacts";
import FileUploadModal from "@/app/components/shared/FileUploadModal";
import FilePreviewAndSavingModal from "@/app/components/shared/FilePreviewAndSavingModal";
import ContactModal from "@/app/components/shared/ContactModal";
import AggregateToDos from "@/app/components/board/AggregateToDos";
import ToDoModal from "@/app/components/shared/ToDoModal"
import _ from "lodash"

const navItems = [
  { name: "Board", icon: BoardSlate },
  { name: "Docs", icon: DocsIcon },
  { name: "Contacts", icon: ContactsIcon },
  { name: "To-do", icon: ToDoIcon },
  { name: "Metrics", icon: MetricsIcon },
];

const Board = () => {
  const {
    openConfirmModal,
    openBasicInputModal,
    confirmationModalConfig,
    activeItem,
    setActiveItem,
    basicInputModalConfig,
    openFileUploadModal,
    fileUploadModalConfig,
    openFileSavingModal,
    fileSavingModalConfig,
    openContactModal,
    contactModalConfig,
    openToDoModal,
    toDoModalConfig,
    selectedSidebar
  } = useKanban();

  return (
    <>
      <ConfirmationModal
        open={openConfirmModal}
        config={confirmationModalConfig}
      />
      <BasicInputModal
        open={openBasicInputModal}
        config={basicInputModalConfig}
      />
      <FileUploadModal
        open={openFileUploadModal}
        config={fileUploadModalConfig}
      />
      <FilePreviewAndSavingModal
        open={openFileSavingModal}
        config={fileSavingModalConfig}
      />
      <ToDoModal
        open={openToDoModal}
        config={toDoModalConfig}
      />

      <ContactModal
        open={openContactModal}
        config={contactModalConfig} 
      />

      <main className="flex flex-col gap-[64px] min-w-screen">
        {/* breadcrum and share area */}
        <div className="flex justify-between items-center flex-wrap gap-4 min-w-full relative">
          <Breadcrumb currentTab={activeItem} currentBoard={selectedSidebar}/>

          <div className="flex items-center gap-[8px]">
            <Button
              children="Add new"
              iconPosition="left"
              iconPath="/assets/icons/plus.svg"
              colorScheme="light"
            />
            <Button
              children="Share"
              iconPosition="right"
              iconPath="/assets/icons/share.svg"
              colorScheme="primary"
            />
          </div>
        </div>

        {/* search and navigation */}
        <div className="space-y-[32px] min-w-full">
          <h2 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px]">
            {_.capitalize(selectedSidebar)}
          </h2>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <BoardNavigation
              activeItem={activeItem}
              setActiveItem={setActiveItem}
              navItems={navItems}
            />
            <div className="flex gap-[16px] md:gap-[8px] items-center">
              <Search />
              <Filter />
            </div>
          </div>
        </div>

        {/* kanban */}
        <div className="min-w-full  overflow-x-scroll">
          {activeItem === "Board" && <KanbanBoard />}

          {activeItem === "Docs" && <AggregateDocs />}

          {activeItem === "Contacts" && <AggregateContacts />}

          {activeItem === "To-do" && <AggregateToDos />}
        </div>
      </main>
    </>
  );
};

export default Board;
