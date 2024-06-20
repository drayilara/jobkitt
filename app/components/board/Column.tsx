import { Droppable, Draggable } from "react-beautiful-dnd";
import ColumnContainer from "./ColumnContainer"
import JobCard from "./JobCard"

const Column = ({ column, jobs, index }) => {
  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided) => (
        <ColumnContainer
        provided={provided}
        >
          <h2 className="font-bold mb-4">{column.title}</h2>
          <Droppable droppableId={column.id}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`${
                  snapshot.isDraggingOver ? "bg-gray-300" : "bg-gray-100"
                } space-y-4 min-h-[500px] transition-all`}
              >
                {jobs.map((job, index) => (
                  <JobCard key={job.id} job={job} index={index} />
                ))}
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