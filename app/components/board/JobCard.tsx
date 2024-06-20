import { Draggable } from "react-beautiful-dnd";

const JobCard = ({ job, index }) => {
  return (
    <Draggable index={index} draggableId={job.id}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`${
            snapshot.isDragging ? "bg-indigo-200" : "bg-white"
          } p-4 rounded-lg shadow cursor-pointer`}
        >
          {job.content}
        </div>
      )}
    </Draggable>
  );
};

export default JobCard