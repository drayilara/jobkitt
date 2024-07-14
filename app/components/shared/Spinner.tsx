"use client";

import React from "react";
import { useSpinner } from "@/app/context/SpinnerContext";
import LoadingIcon from "@/app/components/icons/LoadingIcon"

const Spinner = () => {
  const { isLoading } = useSpinner();

  if (!isLoading) return null;
  return (

    <div className="flex items-center gap-2 fixed top-6 right-12">
     <span className="text-jkitt-dark-500 text-[16px] front-[600]">Saving...</span>
      <div className="animate-spin">
      <LoadingIcon />
      </div>
    </div>
  );
};

export default Spinner;
