import React, { createContext, useContext, useState } from "react";

// Create the context
const KanbanContext = createContext(null);

// Provider component
export const KanbanProvider = ({ children }) => {
  const [activeItem, setActiveItem] = useState("Board");

  const [selectedSidebar, setSelectedSidebar] = useState("Board")

  const [openConfirmModal, setOpenConfirmModal] = useState(false);

  const [openBasicInputModal, setOpenBasicInputModal] = useState(false);

  const [openJobModal, setOpenJobModal] = useState(false);

  const [jobToEdit, setJobToEdit] = useState(null)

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
    loading: false,
    handleOk: () => {},
    handleCancel: () => {
      setOpenConfirmModal(false);
    },
  });

  const [basicInputModalConfig, setBasicInputModalConfig] = useState({
    title: "Confirm Action",
    cancelText: "Cancel",
    okText: "OK",
    handleSubmit: () => {},
    handleCancel: () => {
      setOpenBasicInputModal(false);
    },
    fields: [],
    loading: false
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

  const handleCloseBasicInputModal = () => {
    setOpenBasicInputModal(false)
  }

  const handleOpenEditJobModal = (jobId) => {
    setOpenJobModal(true);
    setAddingJob(false);
    setJobToEdit(jobId)
  };

  const handleCloseJobModal = () => {
    setOpenJobModal(false);
    setAddingJob(false);
    setJobToEdit(null)
  };

  const handleCloseConfirmModal = () => {
    setOpenConfirmModal(false)
  }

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
    jobToEdit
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
        handleCloseBasicInputModal,
        openJobModal,
        jobModalConfig,
        openFileUploadModal,
        fileUploadModalConfig,
        openFileSavingModal,
        fileSavingModalConfig,
        openContactModal,
        contactModalConfig,
        openToDoModal,
        toDoModalConfig,
        setSelectedSidebar,
        selectedSidebar,
        setBasicInputModalConfig,
        setConfirmationModalConfig,
        handleCloseConfirmModal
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
