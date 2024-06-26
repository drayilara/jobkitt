"use client";
import { useState } from "react";
import Breadcrumb from "@/app/components/board/Breadcrumb";
import Button from "@/app/components/shared/Button";
import BoardNavigation from "@/app/components/board/BoardNavigation";
import Search from "@/app/components/shared/Search";
import Filter from "@/app/components/shared/Filter";
import KanbanBoard from "@/app/components/board/Kanban";
import ConfirmationModal from "@/app/components/shared/ConfirmationModal";
import BasicInputModal from "@/app/components/shared/BasicInputModal";
import { useKanban } from "@/app/context/KanbanContext";

const Board = () => {
  const {
    openConfirmModal,
    openBasicInputModal,
    confirmationModalConfig,
    activeItem,
    setActiveItem,
    basicInputModalConfig,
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
      <main className="flex flex-col gap-[64px] min-w-screen overflow-x-scroll">
        {/* breadcrum and share area */}
        <div className="flex justify-between items-center flex-wrap gap-4 min-w-full relative">
          <Breadcrumb />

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
            🥳 Career Board{" "}
          </h2>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <BoardNavigation
              activeItem={activeItem}
              setActiveItem={setActiveItem}
            />
            <div className="flex gap-[16px] md:gap-[8px] items-center">
              <Search />
              <Filter />
            </div>
          </div>
        </div>

        {/* kanban */}
        <div className="min-w-full">
          <KanbanBoard />
        </div>
      </main>
    </>
  );
};

export default Board;
