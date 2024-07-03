import React, { createContext, useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Create the context
const KanbanContext = createContext(null);

const formSchema = z.object({
  newColumnName: z
    .string()
    .min(2, { message: "Must be at least 2 characters" }),
  newColumn: z.string().min(2, { message: "Must be at least 2 characters" }),
});

// Provider component
export const KanbanProvider = ({ children }) => {
  const [activeItem, setActiveItem] = useState("Board");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const [openConfirmModal, setOpenConfirmModal] = useState(false);

  const [openBasicInputModal, setOpenBasicInputModal] = useState(false);

  const [openJobModal, setOpenJobModal] = useState(false);

  const [addingJob, setAddingJob] = useState(false);

  const [openFileUploadModal, setOpenFileUploadModal] = useState(false);

  const [openFileSavingModal, setOpenFileSavingModal] = useState(false);

  const [openContactModal, setOpenContactModal] = useState(false);

  const [openToDoModal, setOpenToDoModal] = useState(false);

  const [confirmationModalConfig, setConfirmationModalConfig] = useState({
    title: "Confirm Action",
    subtext: "Are you sure you want to perform this action?",
    cancelText: "Cancel",
    okText: "OK",
    handleOk: () => {},
    handleCancel: () => {
      setOpenConfirmModal(false);
    },
  });

  const [basicInputModalConfig, setBasicInputModalConfig] = useState({
    title: "Confirm Action",
    cancelText: "Cancel",
    okText: "OK",
    register,
    handleSubmit,
    errors,
    handleCancel: () => {
      setOpenBasicInputModal(false);
    },
    fields: [],
  });

  const handleOpenConfirmModal = (newConfig) => {
    setConfirmationModalConfig({
      ...confirmationModalConfig,
      ...newConfig,
    });
    setOpenConfirmModal(true);
  };

  const handleOpenBasicInputModal = (newConfig) => {
    setBasicInputModalConfig({
      ...basicInputModalConfig,
      ...newConfig,
    });
    setOpenBasicInputModal(true);
  };

  const handleOpenAddJobModal = () => {
    setOpenJobModal(true);
    setAddingJob(true);
  };

  const handleOpenEditJobModal = () => {
    setOpenJobModal(true);
    setAddingJob(false);
  };

  const handleCloseJobModal = () => {
    setOpenJobModal(false);
    setAddingJob(false);
  };

  const handleCloseFileUploadModal = () => {
    setOpenFileUploadModal(false);
  };

  const handleOpenFileUploadModal = () => {
    setOpenFileUploadModal(true);
  };

  const handleOpenToDoModal = () => {
    setOpenToDoModal(true)
  }

  const handleCloseToDoModal = () => {
    setOpenToDoModal(false)
  }

  const toDoModalConfig = {
    handleOpenToDoModal, 
    handleCloseToDoModal
  }

  const jobModalConfig = {
    addingJob,
    handleOpenAddJobModal,
    handleOpenEditJobModal,
    handleCloseJobModal,
  };

  const fileUploadModalConfig = {
    handleCloseFileUploadModal,
    handleOpenFileUploadModal,
  };

  const handleOpenFileSavingModal = () => {
    setOpenFileSavingModal(true);
  };

  const handleCloseFileSavingModal = () => {
    setOpenFileSavingModal(false);
  };

  const fileSavingModalConfig = {
    handleCloseFileSavingModal,
    handleOpenFileSavingModal,
  };

  const handleOpenContactModal = () => {
    setOpenContactModal(true)
  }

  const handleCloseContactModal = () => {
    setOpenContactModal(false)
  }

  const contactModalConfig = {
    handleOpenContactModal,
    handleCloseContactModal
  }


  useEffect(() => {
    setBasicInputModalConfig((prevConfig) => ({
      ...prevConfig,
      errors,
    }));
  }, [errors]);

  return (
    <KanbanContext.Provider
      value={{
        activeItem,
        setActiveItem,
        confirmationModalConfig,
        basicInputModalConfig,
        openConfirmModal,
        openBasicInputModal,
        setOpenConfirmModal,
        setOpenBasicInputModal,
        handleOpenConfirmModal,
        handleOpenBasicInputModal,
        openJobModal,
        jobModalConfig,
        openFileUploadModal,
        fileUploadModalConfig,
        openFileSavingModal,
        fileSavingModalConfig,
        openContactModal,
        contactModalConfig,
        openToDoModal,
        toDoModalConfig
      }}
    >
      {children}
    </KanbanContext.Provider>
  );
};

// Custom hook to use the Kanban context
export const useKanban = () => {
  return useContext(KanbanContext);
};
