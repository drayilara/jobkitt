"use client";

import React from "react";
import { useSpinner } from "@/app/context/SpinnerContext";

const Spinner = () => {
  const { isLoading } = useSpinner();

  if (!isLoading) return null;

  /* TO DO: Find the right icon to use for this spinner */
  return (
    <div className="animate-spin w-6 h-6 bg-jkitt-purple-500 rounded-sm fixed top-6 right-12"></div>
  );
};

export default Spinner;
