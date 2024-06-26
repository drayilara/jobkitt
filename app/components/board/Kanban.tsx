import React, { useState } from "react";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import ContainerOfColmuns from "./ContainerOfColumns";
import Column from "./Column";
import useDragEndHandler from "@/app/hooks/useDragEnd";
import WishListJobs from "@/app/components/icons/WishListJobs";
import InterviewJobs from "@/app/components/icons/InterviewsJobs";
import RejectedJobs from "@/app/components/icons/RejectedJobs";
import OffersJobs from "@/app/components/icons/OffersJobs";
import AppliedJobs from "@/app/components/icons/AppliedJobs";
import Button from "@/app/components/shared/Button";
import { useKanban } from "@/app/context/KanbanContext";


const initialData = {
  columns: {
    "column-1": {
      id: "column-1",
      title: "Catalogue",
      icon: <WishListJobs />,
      jobIds: ["job-1", "job-2", "job-3"],
    },
    "column-2": {
      id: "column-2",
      title: "Applied",
      icon: <AppliedJobs />,
      jobIds: ["job-4"],
    },
    "column-3": {
      id: "column-3",
      title: "Interview",
      icon: <InterviewJobs />,
      jobIds: [],
    },
    "column-4": {
      id: "column-4",
      title: "Offers",
      icon: <OffersJobs />,
      jobIds: ["job-5", "job-6"],
    },
    "column-5": {
      id: "column-5",
      title: "Rejected",
      icon: <RejectedJobs />,
      jobIds: ["job-7"],
    },
  },
  jobs: {
    "job-1": {
      id: "job-1",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-2": {
      id: "job-2",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-3": {
      id: "job-3",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-4": {
      id: "job-4",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-5": {
      id: "job-5",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-6": {
      id: "job-6",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
    "job-7": {
      id: "job-7",
      title: "Sr. Frontend Developer",
      companyName: "Jobkitt",
      location: "Lagos, Ik",
      companyLogoURL: "/assets/icons/jobkitt_logo.svg",
      daysAgo: 1,
      attachmentsCount: 2,
    },
  },
  columnOrder: ["column-1", "column-2", "column-3", "column-4", "column-5"],
};

const KanbanBoard = () => {
  const [data, setData] = useState(initialData);
  const onDragEnd = useDragEndHandler(data, setData);
  const { handleOpenBasicInputModal } = useKanban();

  const addNewColumn = {
    title: `Add a new list`,
    cancelText: "Cancel",
    okText: "Add list",
    handleOk: (data) => {
      alert(JSON.stringify(data));
    },
    fields: [
      {
        type: "text",
        label: "Name of list",
        name: "newColumn",
        placeholder: "new list here",
      },
    ],
  };
  

  return (
    <div className="flex gap-x-[24px] items-start justify-start">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable
          droppableId="all-columns"
          type="column"
          direction="horizontal"
        >
          {(provided) => (
            <ContainerOfColmuns provided={provided}>
              {data.columnOrder.map((columnId, index) => {
                const column = data.columns[columnId];
                const jobs = column.jobIds.map((id) => data.jobs[id]);
                return (
                  <Column
                    key={column.id}
                    column={column}
                    jobs={jobs}
                    index={index}
                  />
                );
              })}
            </ContainerOfColmuns>
          )}
        </Droppable>
      </DragDropContext>
      <div className="max-w-[50%]" onClick={() => handleOpenBasicInputModal(addNewColumn)}>
        <Button
          children="Add new"
          iconPosition="left"
          iconPath="/assets/icons/plus.svg"
          colorScheme="light"
        />
      </div>
    </div>
  );
};

export default KanbanBoard;
