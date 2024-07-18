import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import ContainerOfColmuns from "./ContainerOfColumns";
import Column from "./Column";
import useDragEndHandler from "@/app/hooks/useDragEnd";
import WishListJobs from "@/app/components/icons/WishListJobs";
import InterviewJobs from "@/app/components/icons/InterviewsJobs";
import RejectedJobs from "@/app/components/icons/RejectedJobs";
import OffersJobs from "@/app/components/icons/OffersJobs";
import AppliedJobs from "@/app/components/icons/AppliedJobs";
import CustomListIcon from "@/app/components/icons/CustomListIcon";
import Button from "@/app/components/shared/Button";
import { useKanban } from "@/app/context/KanbanContext";
import usePathSegment from "@/app/hooks/usePathSegment";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { firestore } from "@/firebase";
import toast from "react-hot-toast";
import { useSpinner } from "@/app/context/SpinnerContext";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import JobModal from "./JobModal";

export const newColumnSchema = z.object({
  newColumn: z.string().min(2, { message: "Must be at least 2 characters" }),
});

const KanbanBoard = () => {
  const boardId = usePathSegment(1);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [addingNewCol, setAddingNewCol] = useState(false);
  const onDragEnd = useDragEndHandler(data, setData);
  const [columnAddingJobTo, setColumnAddingJobTo] = useState(null)
  const { handleOpenBasicInputModal, setBasicInputModalConfig, handleCloseBasicInputModal } = useKanban();
  const { showSpinner, hideSpinner } = useSpinner();

  const {
    openJobModal,
    jobModalConfig,
    addingJob
  } = useKanban();

    // Form 1: Add Column Form
  const {
    register: registerNewColumn,
    handleSubmit: handleSubmitNewColumn,
    formState: { errors: newColumnError },
  } = useForm({
    resolver: zodResolver(newColumnSchema),
  });

  console.log("Data: ", data);

   const fetchBoard = async () => {
      if (!boardId) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const boardDocRef = doc(firestore, "boards", boardId);
        const boardDoc = await getDoc(boardDocRef);

        if (boardDoc.exists()) {
          const boardData = boardDoc.data();
          const { columns, ...restData } = boardData.boardMappings;

          const modifiedColumns = Object.keys(columns).reduce(
            (acc, columnId) => {
              const column = columns[columnId];
              return {
                ...acc,
                [columnId]: {
                  ...column,
                  icon: iconMapping[column.icon],
                },
              };
            },
            {}
          );

          setData({
            ...restData,
            columns: modifiedColumns,
          });
        } else {
          toast.error("Something went wrong, we could not find this board");
        }
      } catch (err) {
        toast.error("Something went wrong");
        console.error("Error fetching document:", err);
      } finally {
        setLoading(false);
      }
    }

  const iconMapping = {
    Catalogue: <WishListJobs />,
    Applied: <AppliedJobs />,
    Interview: <InterviewJobs />,
    Offers: <OffersJobs />,
    Rejected: <RejectedJobs />,
    Custom: <CustomListIcon />,
  };

const handleNewColumn = async (formData) => {
  try {
    setAddingNewCol(true)
    console.log("formData: ", formData.newColumn);

    const newColumnId = `column-${Date.now()}`;
    const newColumn = {
      id: newColumnId,
      title: formData.newColumn,
      icon: "Custom",
      jobIds: [],
    };

    const newColumns = {
      ...data.columns,
      [newColumnId]: newColumn,
    };

    const newColumnOrder = [...data.columnOrder, newColumnId];

    const updatedData = {
      ...data,
      columns: newColumns,
      columnOrder: newColumnOrder,
    };

    console.log("Updated data: ", updatedData);

    setData(updatedData);

    showSpinner();

    const boardDocRef = doc(firestore, "boards", boardId);
     await updateDoc(boardDocRef, {
       [`boardMappings.columns.${newColumnId}`]: newColumn,
       "boardMappings.columnOrder": newColumnOrder,
     });
    
    await fetchBoard();

    toast.success("New column added successfully!");
    handleCloseBasicInputModal();
  } catch (err) {
    console.error("Error adding new column:", err);
    toast.error("Failed to add new column. Please try again.");
  } finally {
    hideSpinner();
    setAddingNewCol(false)
  }
};



  const addNewColumn = {
    title: `Add a new list`,
    cancelText: "Cancel",
    okText: "Add list",
    handleOk: (formData) => handleNewColumn(formData),
    handleSubmit: handleSubmitNewColumn,
    errors: newColumnError,
    register: registerNewColumn,
    fields: [
      {
        type: "text",
        label: "Name of list",
        name: "newColumn",
        placeholder: "new list here",
      },
    ],
    loading
  };

  useEffect(() => {
    const updateColumnOrder = async () => {
      if (!boardId || !data.columnOrder) return;

      try {
        showSpinner();
        const boardDocRef = doc(firestore, "boards", boardId);
        await updateDoc(boardDocRef, {
          "boardMappings.columnOrder": data.columnOrder,
        });
      } catch (err) {
        console.error("Error updating column order:", err);
      } finally {
        hideSpinner();
      }
    };

    updateColumnOrder();
  }, [data]);

    useEffect(() => {
    fetchBoard();
  }, [boardId]);

    useEffect(() => {
    setBasicInputModalConfig((prevConfig) => ({
      ...prevConfig,
      errors: newColumnError,
      loading: addingNewCol
    }));
  }, [newColumnError, addingNewCol]);

  return (
    <>
      <JobModal open={openJobModal} config={{...jobModalConfig, boardId, column: columnAddingJobTo, setBoardMappings:setData }} />
      <div className="flex gap-x-[24px] items-start justify-start min-h-[300px]">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable
            droppableId="all-columns"
            type="column"
            direction="horizontal"
          >
            {(provided) => (
              <ContainerOfColmuns provided={provided}>
                {data.columnOrder?.map((columnId, index) => {
                  const column = data.columns[columnId];
                  const jobs = column.jobIds.map((id) => data.jobs[id]);
                  return (
                    <Column
                      key={column.id}
                      column={column}
                      jobs={jobs}
                      index={index}
                      boardMappings={data}
                      setBoardMappings={setData}
                      boardId={boardId}
                      setColumnAddingJobTo={setColumnAddingJobTo}
                    />
                  );
                })}
              </ContainerOfColmuns>
            )}
          </Droppable>
        </DragDropContext>
        <div
          className="max-w-[50%]"
          onClick={() => handleOpenBasicInputModal(addNewColumn)}
        >
          <Button
            children="Add new"
            iconPosition="left"
            iconPath="/assets/icons/plus.svg"
            colorScheme="light"
          />
        </div>
      </div>
    </>
  );
};

export default KanbanBoard;
