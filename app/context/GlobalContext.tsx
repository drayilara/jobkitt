 "use client"

import React, { createContext, useContext, useState } from "react";

const GlobalContext = createContext(null);

export const GlobalProvider = ({ children }) => {
  const [openPricingModal, setOpenPricingModal] = useState(false);
  const [chats, setChats] = useState([]);
  const [newChatCreated, setNewChatCreated] = useState(false);

  
  const value = {
    openPricingModal,
    setOpenPricingModal,
    chats,
    setChats,
    setNewChatCreated,
    newChatCreated,
  };

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
};


export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobalContext must be used within a GlobalProvider");
  }
  return context;
};
