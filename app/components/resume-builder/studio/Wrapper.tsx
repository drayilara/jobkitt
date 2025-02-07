"use client";
import React from "react";
import useIsMobile from "@/app/hooks/useIsMobile";

const StudioWrapper = ({ children }) => {
  const isMobile = useIsMobile();
  return (
    <main
      className={`flex flex-col p-${!isMobile && "[12px]"} ${
        isMobile ? "bg-jkitt-neutral-50" : "bg-jkitt-neutral-200"
      } h-screen h-svh `}
    >
      {children}
    </main>
  );
};

export default StudioWrapper;
