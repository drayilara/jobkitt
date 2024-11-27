"use client";

import React, { createContext, useState, useContext } from "react";

const SpinnerContext = createContext(null);

export const SpinnerProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  
  const showSpinner = () => setIsLoading(true);
  const hideSpinner = () => setIsLoading(false);

  return (
    <SpinnerContext.Provider value={{ isLoading, showSpinner, hideSpinner }}>
      {children}
    </SpinnerContext.Provider>
  );
};

export const useSpinner = () => useContext(SpinnerContext);
