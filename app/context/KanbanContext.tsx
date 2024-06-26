import React, { createContext, useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Create the context
const KanbanContext = createContext(null);

const formSchema = z.object({
  newColumnName: z.string().min(2, { message: "Must be at least 2 characters" }),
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

    useEffect(() => {
      setBasicInputModalConfig((prevConfig) => ({
        ...prevConfig,
        errors
      }));
    }, [errors]);

  console.log(errors);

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
