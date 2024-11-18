import React from "react";
import PlusIcon from "@/app/components/icons/PlusIcon";
import CategoryAndSearchBasedFilter from "@/app/components/shared/CategoryAndSearchBasedFilter"
import SieveFilterIcon from "@/app/components/icons/SieveFilterIcon"
import EmptyFolder from "@/app/components/icons/EmptyFolder"
import EmptyStateJobModal from "./EmptyStateJobModal";
import WhitePlusIcon from "@/app/components/icons/WhitePlusIcon";
import {useKanban} from "@/app/context/KanbanContext"
import AllDocs from "./AllDocs";



const AggregateDocs = () => {
    const {
        fileUploadModalConfig
    } = useKanban();
    
    const isEmptyState = false;

  return (
    <div>
        <div className="flex justify-between items center gap-6 flex-wrap">
            <div className="flex items-center gap-[24px]">
                <h3 className="text-[25px] font-[600] text-jkitt-dark-500">Docs</h3>
                <div className="flex items-center gap-[16px]">
                    <div className="flex gap-[8px] items-center">
                        <SieveFilterIcon />
                        <span className="text-jkitt-dark-200 text-[12px] font-[500]">Show</span>
                    </div>
                    <CategoryAndSearchBasedFilter />
                </div>
            </div>

            <button 
                onClick={fileUploadModalConfig.handleOpenFileUploadModal}
                style={{
                        background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
                    }}
                className="flex max-w-max justify-center items-center gap-[8px] rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto">
                    <WhitePlusIcon />
                    <span className="mr-2">Upload File</span> 
            </button>
        </div>

            {
            isEmptyState && (
                <div className="my-[128px]">
                <EmptyStateJobModal 
                    icon={<EmptyFolder />}
                    headingText="It’s empty here"
                    subText="You currently don’t have any documents, all uploads will appear here."
                    actionText="Upload file"
                />
                </div>
            )
            }


            {
            !isEmptyState && (
                <div className="my-[48px]">
                <AllDocs />
                </div>
            )
            }
    </div>
  );
};

export default AggregateDocs;
