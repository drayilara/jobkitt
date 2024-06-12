'use client';

import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/firebase';
import { authListener } from '@/app/context/AuthContext';

const SignInWithGoogle = () => {
  const [loading, setLoading] = useState(false);

  const { user } = authListener();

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

  return <>Component UI goes here</>;
};

export default SignInWithGoogle;
