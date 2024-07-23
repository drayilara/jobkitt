import { Droppable, Draggable } from "react-beautiful-dnd";
import { useEffect, useState } from "react";
import WishListJobs from "@/app/components/icons/WishListJobs";
import InterviewJobs from "@/app/components/icons/InterviewsJobs";
import RejectedJobs from "@/app/components/icons/RejectedJobs";
import OffersJobs from "@/app/components/icons/OffersJobs";
import AppliedJobs from "@/app/components/icons/AppliedJobs";
import CustomListIcon from "@/app/components/icons/CustomListIcon";
import ColumnContainer from "./ColumnContainer";
import JobCard from "./JobCard";
import DragHandle from "@/app/components/icons/DragHandle";
import AddJobButton from "./AddJobButton";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import SingleEllipse from "@/app/components/icons/SingleEllipse";
import Pencil from "@/app/components/icons/Pencil";
import DeleteBasket from "@/app/components/icons/DeleteBasket";
import { useKanban } from "@/app/context/KanbanContext";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { firestore as db } from "@/firebase";
import { doc, updateDoc, arrayRemove, deleteField } from "firebase/firestore";
import toast from "react-hot-toast";

export const newNameOfColumnSchema = z.object({
  newNameOfColumn: z.string().min(2, { message: "Must be at least 2 characters" }),
});

const Column = ({
  column,
  jobs,
  index,
  boardMappings,
  setBoardMappings,
  boardId,
  setColumnAddingJobTo,
}) => {
  const {
    handleOpenConfirmModal,
    handleOpenBasicInputModal,
    jobModalConfig: { handleOpenAddJobModal },
    setBasicInputModalConfig,
    handleCloseBasicInputModal,
    setConfirmationModalConfig,
    handleCloseConfirmModal,
  } = useKanban();

  const [loadingRename, setLoadingRename] = useState(false);
  const [deletingCol, setDeletingCol] = useState(false);

  // Form 2: Edit Column Name Form
  const {
    register: registerNewColumnName,
    handleSubmit: handleSubmitNewColumnName,
    formState: { errors: newColumnNameErrors },
  } = useForm({
    resolver: zodResolver(newNameOfColumnSchema),
    mode: "onSubmit",
  });

  const handleDeleteColumn = async () => {
    try {
      console.log("Setting deletingCol to true");
       setDeletingCol(true);
      const columnId = column.id;

      // Update local state
      setBoardMappings((prevState) => {
        const newState = { ...prevState };

        // Remove the column from columnOrder
        newState.columnOrder = newState.columnOrder.filter(
          (id) => id !== columnId
        );

        // Check if the column exists in the state
        if (newState.columns[columnId]) {
          // Remove all jobs related to the column
          if (newState.columns[columnId].jobIds) {
            newState.columns[columnId].jobIds.forEach((jobId) => {
              delete newState.jobs[jobId];
            });
          }
          // Remove the column from columns
          delete newState.columns[columnId];
        }

        return newState;
      });

      // Firestore update query
      const boardDocRef = doc(db, "boards", boardId); // Create document reference

      // Construct the updates for Firestore

      const updates = {
        [`boardMappings.columnOrder`]: arrayRemove(columnId),
        [`boardMappings.columns.${columnId}`]: deleteField(),
      };

      // Check if the column exists in the state
      if (boardMappings.columns[columnId]) {
        // Delete jobs related to the column
        if (boardMappings.columns[columnId].jobIds) {
          boardMappings.columns[columnId].jobIds.forEach((jobId) => {
            updates[`boardMappings.jobs.${jobId}`] = deleteField();
          });
        }
      }

      /* TO DO
      1. Delete all associated resources with the associated jobs unless they are linked elsewhere?
      2. Delete all other relationships - like jobs stored under user.
      3. Any other deletes neecessary for a complete clean up.
    */

      // Perform the Firestore update
      await updateDoc(boardDocRef, updates);
      console.log("Column deleted successfully");
      toast.success("List deleted successfully");
      setDeletingCol(false);
      handleCloseConfirmModal();
    } catch (error) {
      console.error("Error updating Firestore: ", error);
      toast.error("Something went wrong");
    } finally {
      console.log("Deletion operation completed");
    }
  };

  const confirmationModalConfig = {
    title: `Delete the "${column.title}" list`,
    subtext:
      "By deleting this list you will lose of all the jobs contained within it. Would you like to proceed?",
    cancelText: "Cancel",
    okText: "Yes, Delete",
    loading: deletingCol,
    handleOk: () => handleDeleteColumn(),
  };

  const actualSubmitHandlerForRenameColumn = async (data) => {
    try {
      setLoadingRename(true);
      const newTitle = data.newNameOfColumn;
      const columnId = column.id;

      /* optimistic update */
      setBoardMappings((prevState) => {
        const newState = { ...prevState };
        newState.columns[columnId].title = newTitle;
        return newState;
      });

      const boardDocRef = doc(db, "boards", boardId);

      await updateDoc(boardDocRef, {
        [`boardMappings.columns.${columnId}.title`]: newTitle,
      });
      handleCloseBasicInputModal();
    } catch (e) {
      console.log("Error: ", e);
      toast.error("Column title not updated, something went wrong");
    } finally {
      setLoadingRename(false);
    }
  };

  const basicInputModalConfig = {
    title: `Rename the "${column.title}" list`,
    cancelText: "Cancel",
    okText: "Rename",
    handleOk: (data) => actualSubmitHandlerForRenameColumn(data),
    register: registerNewColumnName,
    handleSubmit: handleSubmitNewColumnName,
    errors: newColumnNameErrors,
    loading: loadingRename,
    fields: [
      {
        type: "text",
        label: "New name",
        name: "newNameOfColumn",
        placeholder: "new name here",
      },
    ],
  };

  useEffect(() => {
    setBasicInputModalConfig((prevConfig) => ({
      ...prevConfig,
      errors: newColumnNameErrors,
      loading: loadingRename,
    }));

  }, [newColumnNameErrors, loadingRename]);

  const options = [
    {
      label: "Rename",
      icon: Pencil,
      styles: "text-jkitt-dark-200",
      onClick: () => handleOpenBasicInputModal(basicInputModalConfig),
    },
    {
      label: "Delete list",
      icon: DeleteBasket,
      styles: "text-jkitt-flame-100",
      onClick: () => handleOpenConfirmModal(confirmationModalConfig),
    },
  ];

  useEffect(() => {
    setConfirmationModalConfig((prev) => (
      {
        ...prev,
        loading: deletingCol,
      }
    ))
  }, [deletingCol]);

    const iconMapping = {
    Catalogue: <WishListJobs />,
    Applied: <AppliedJobs />,
    Interview: <InterviewJobs />,
    Offers: <OffersJobs />,
    Rejected: <RejectedJobs />,
    Custom: <CustomListIcon />,
    };

    const getIcon = (key) => {
      return iconMapping[key] || null; 
    };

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
                {getIcon(column.icon)}
                <div className="flex gap-1">
                  <h2 className="font-[700] text-[14px] leading-[21px] text-jkitt-dark-500">
                    {column.title}
                  </h2>
                  <span className="font-[600] text-[14px] leading-[21px] text-jkitt-dark-200">
                    {jobs.length}
                  </span>
                </div>
              </div>
              <div>
                <OptionsDropdown
                  options={options}
                  trigger={<SingleEllipse />}
                  higlightTrigger={false}
                />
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
                    ? "bg-jkitt-purple-50"
                    : "bg-jkitt-neutral-200"
                } space-y-[8px] transition-all flex flex-col justify-end`}
              >
                {jobs.map((job, index) => (
                  <JobCard key={job.id} job={job} index={index} setBoardMappings={setBoardMappings} column={column} boardId={boardId} />
                ))}
                <AddJobButton onClick={() => {
                  handleOpenAddJobModal()
                  setColumnAddingJobTo(column.id)
                }
                } />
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
