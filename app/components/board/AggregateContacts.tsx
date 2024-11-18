import React from "react";
import LargeContactAvatar from "@/app/components/icons/LargeContactAvatar"
import EmptyStateJobModal from "./EmptyStateJobModal";
import WhitePlusIcon from "@/app/components/icons/WhitePlusIcon";
import {useKanban} from "@/app/context/KanbanContext"
import AllContacts from "./AllContacts";
import Search from "@/app/components/shared/Search"




const AggregateDocs = () => {
    const {
        contactModalConfig
    } = useKanban();
    
    const isEmptyState = false;

  return (
    <div>
        <div className="flex justify-between items center gap-6 flex-wrap">
            <div className="flex items-center gap-[24px]">
                <h3 className="text-[25px] font-[600] text-jkitt-dark-500">Contacts</h3>
                <Search />
            </div>

            <button 
                onClick={contactModalConfig.handleOpenContactModal}
                style={{
                        background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
                    }}
                className="flex max-w-max justify-center items-center gap-[8px] rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto">
                    <WhitePlusIcon />
                    <span className="mr-2">Add Contact</span> 
            </button>
        </div>

            {
            isEmptyState && (
                <div className="my-[128px] text-center">
                <EmptyStateJobModal 
                    icon={<LargeContactAvatar />}
                    headingText="It’s lonely in here..."
                    subText="You currently don’t have any contacts, all uploaded contacts will appear here."
                    actionText="Add Contact"
                />
                </div>
            )
            }


            {
            !isEmptyState && (
                <div className="my-[48px]">
                <AllContacts />
                </div>
            )
            }
    </div>
  );
};

export default AggregateDocs;
