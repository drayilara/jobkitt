import React from "react";
import LargeContactAvatar from "@/app/components/icons/LargeContactAvatar";
import EmptyStateJobModal from "./EmptyStateJobModal";
import WhitePlusIcon from "@/app/components/icons/WhitePlusIcon";
import { useKanban } from "@/app/context/KanbanContext";
import AllContacts from "./AllContacts";
import CategoryAndSearchBasedFilter from "../shared/CategoryAndSearchBasedFilter";
import SieveFilterIcon from "@/app/components/icons/SieveFilterIcon";
import GrayListIcon from "@/app/components/icons/GrayListIcon"


const AggregateDocs = () => {
  const { toDoModalConfig } = useKanban();

  const isEmptyState = true;

  return (
    <div>
      <div className="flex justify-between items center gap-6 flex-wrap">
        <div className="flex items-center gap-[24px]">
          <h3 className="text-[25px] font-[600] text-jkitt-dark-500">To-Do</h3>
          <div className="flex items-center gap-[16px]">
            <div className="flex gap-[8px] items-center">
              <SieveFilterIcon />
              <span className="text-jkitt-dark-200 text-[12px] font-[500]">
                Show
              </span>
            </div>
            <CategoryAndSearchBasedFilter />
          </div>
        </div>

        <button
          onClick={toDoModalConfig.handleOpenToDoModal}
          style={{
            background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
          }}
          className="flex max-w-max justify-center items-center gap-[8px] rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto"
        >
          <WhitePlusIcon />
          <span className="mr-2">Create To-do</span>
        </button>
      </div>

      {isEmptyState && (
        <div className="my-[128px] text-center">
          <EmptyStateJobModal
            icon={<GrayListIcon />}
            headingText="Make a checklist..."
            subText="Create a checklist of activities you want to do later, all created lists will appear here."
            actionText="Create To-do"
          />
        </div>
      )}

      {!isEmptyState && (
        <div className="my-[48px]">
          <AllContacts />
        </div>
      )}
    </div>
  );
};

export default AggregateDocs;
