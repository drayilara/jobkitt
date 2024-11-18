const ColumnContainer = ({ provided, children }) => {
  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      className="p-[12px] min-w-[215px] rounded-[12px] bg-jkitt-neutral-200 h-min"
    >
      {children}
    </div>
  );
};

export default ColumnContainer;
