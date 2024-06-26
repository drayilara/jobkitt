const ContainerOfColmuns = ({ provided, children }) => {
  return (
    <div
      ref={provided.innerRef}
      {...provided.droppableProps}
      className="flex space-x-[24px]"
    >
      {children}
      {provided.placeholder}
    </div>
  );
};

export default ContainerOfColmuns;
