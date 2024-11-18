import { useCallback } from "react";

const useDragEndHandler = (data, setData) => {
  const onDragEnd = useCallback((result) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === "column") {
      const newColumnOrder = Array.from(data.columnOrder);
      newColumnOrder.splice(source.index, 1);
      newColumnOrder.splice(destination.index, 0, draggableId);

      setData((prev) => ({
        ...prev,
        columnOrder: newColumnOrder,
      }));
      return;
    }

    const start = data.columns[source.droppableId];
    const finish = data.columns[destination.droppableId];

    if (start === finish) {
      const newJobIds = Array.from(start.jobIds);
      newJobIds.splice(source.index, 1);
      newJobIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...start,
        jobIds: newJobIds,
      };

      setData((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [newColumn.id]: newColumn,
        },
      }));
    } else {
      const startJobIds = Array.from(start.jobIds);
      const finishJobIds = Array.from(finish.jobIds);

      startJobIds.splice(source.index, 1);
      finishJobIds.splice(destination.index, 0, draggableId);

      const newStartColumn = {
        ...start,
        jobIds: startJobIds,
      };

      const newFinishColumn = {
        ...finish,
        jobIds: finishJobIds,
      };

      setData((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [newStartColumn.id]: newStartColumn,
          [newFinishColumn.id]: newFinishColumn,
        },
      }));
    }
  }, [data, setData]);

  return onDragEnd;
};

export default useDragEndHandler;
