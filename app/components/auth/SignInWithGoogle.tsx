"use client";

import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/firebase";
import Button from "@/app/components/shared/Button";

const SignInWithGoogle = () => {
  // TODO: Send this loading state to Global Loading indicator
  const [loading, setLoading] = useState(false);

  const authenticate = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      await signInWithPopup(auth, provider);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      // TODO: Add a toast component
    }
  };

  return (
    <Button
      onClick={authenticate}
      colorScheme="gray"
      iconPath="/assets/icons/google.svg"
    >
      Continue with Google
    </Button>
  );
};

export default SignInWithGoogle;
