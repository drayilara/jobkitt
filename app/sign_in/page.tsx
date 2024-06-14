"use client"

import React from "react";
import { useSpinner } from "@/app/context/SpinnerContext";

const SignIn = () => {
  const { showSpinner, hideSpinner } = useSpinner();

  const handleButtonClick = () => {
    showSpinner();
    setTimeout(() => {
      hideSpinner();
    }, 3000);
  };

  return <div onClick={handleButtonClick}>Sign in components goes here.</div>;
};

export default SignIn;
