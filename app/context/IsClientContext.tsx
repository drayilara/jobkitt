"use client";

import { useContext, createContext, useState, useEffect } from "react";

const IsClientCtx = createContext(false);

export const IsClientCtxProvider = ({ children }) => {
  const [isClient, setIsClient] = useState(false);
  
  
  useEffect(() => setIsClient(true), []);
  return (
    <IsClientCtx.Provider value={isClient}>{children}</IsClientCtx.Provider>
  );
};


  export const useIsClient = () => {
    return useContext(IsClientCtx);
  }
