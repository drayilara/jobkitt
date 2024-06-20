import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import ContainerOfColmuns from "./ContainerOfColumns";
import Column from "./Column";
import useDragEndHandler from "@/app/hooks/useDragEnd";

const initialData = {
  columns: {
    "column-1": {
      id: "column-1",
      title: "Catalogue",
      jobIds: ["job-1", "job-2", "job-3"],
    },
    "column-2": {
      id: "column-2",
      title: "Applied",
      jobIds: ["job-4"],
    },
    "column-3": {
      id: "column-3",
      title: "Interview",
      jobIds: [],
    },
    "column-4": {
      id: "column-4",
      title: "Offers",
      jobIds: ["job-5", "job-6"],
    },
    "column-5": {
      id: "column-5",
      title: "Rejected",
      jobIds: ["job-7"],
    },
  },
  jobs: {
    "job-1": { id: "job-1", content: "Sr. Frontend Developer" },
    "job-2": { id: "job-2", content: "UX Engineer" },
    "job-3": { id: "job-3", content: "React Developer" },
    "job-4": { id: "job-4", content: "Sr. Product Designer" },
    "job-5": { id: "job-5", content: "Interaction Designer" },
    "job-6": { id: "job-6", content: "Design Manager" },
    "job-7": { id: "job-7", content: "Principal Designer" },
  },
  columnOrder: ["column-1", "column-2", "column-3", "column-4", "column-5"],
};

const KanbanBoard = () => {
  const [data, setData] = useState(initialData);
  const onDragEnd = useDragEndHandler(data, setData);
  
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="all-columns" type="column" direction="horizontal">
        {(provided) => (
          <ContainerOfColmuns
            provided={provided}
          >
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
  );
};



export default KanbanBoard;
