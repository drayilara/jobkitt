
const ColumnContainer = ({ provided, children }) => {
  return (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="bg-gray-100 p-4 rounded-lg w-64"
        >
          {children}
        </div>
  );
};

export default ColumnContainer;