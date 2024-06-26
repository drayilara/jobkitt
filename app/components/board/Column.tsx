import { Droppable, Draggable } from "react-beautiful-dnd";
import ColumnContainer from "./ColumnContainer";
import JobCard from "./JobCard";
import DragHandle from "@/app/components/icons/DragHandle";
import AddJobButton from "./AddJobButton"
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import SingleEllipse from "@/app/components/icons/SingleEllipse"
import Pencil from "@/app/components/icons/Pencil"
import DeleteBasket from "@/app/components/icons/DeleteBasket"


const options = [
  { label: "Rename", icon: Pencil, styles: "text-jkitt-dark-200", onClick: () => {} },
  { label: "Delete list", icon: DeleteBasket, styles: "text-jkitt-flame-100", onClick: () => {} },
];

const Column = ({ column, jobs, index }) => {
  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided) => (
        <ColumnContainer provided={provided}>
          <div className="space-y-[24px] pb-[24px]">
            <div
              {...provided.dragHandleProps}
              className="flex justify-center items-center w-full"
            >
              <DragHandle />
            </div>
            <div className="flex justify-between items-center">
              <div className="flex justify-start items-center gap-[12px]">
                {column.icon}
                <div className="flex gap-1">
                  <h2 className="font-[700] text-[14px] leading-[21px] text-jkitt-dark-500">
                    {column.title}
                  </h2>
                  <span className="font-[600] text-[14px] leading-[21px] text-jkitt-dark-200">
                    3
                  </span>
                </div>
              </div>
              <div>
                <OptionsDropdown options={options} trigger={<SingleEllipse />} />
              </div>
            </div>
          </div>
          <Droppable droppableId={column.id}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`${
                  snapshot.isDraggingOver
                    ? "bg-gray-300"
                    : "bg-jkitt-neutral-200"
                } space-y-[8px] transition-all flex flex-col justify-end`}
              >
                {jobs.map((job, index) => (
                  <JobCard key={job.id} job={job} index={index} />
                ))}
                <AddJobButton />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </ColumnContainer>
      )}
    </Draggable>
  );
};

export default Column;
