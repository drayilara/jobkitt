'use client';

import React, { useEffect, useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/firebase';
import { auth_listener } from '@/app/context/AuthContext';
import useLoadingIndicator from '../hooks/useLoadingIndicator';
import useToast from '../hooks/useToast';

const SignInWithGoogle = () => {
  const [loading, set_loading] = useState(false);

  const toast = useToast();
  const { notify, dismiss } = useLoadingIndicator();

  const { user } = auth_listener();

  const authenticate = async () => {
    const provider = new GoogleAuthProvider();
    set_loading(true);
    try {
      await signInWithPopup(auth, provider);
      set_loading(false);
      dismiss();
    } catch (error) {
      set_loading(false);
      toast({ error: error, status: 'error', title: 'Oops' });
      dismiss();
    }
  };

  useEffect(() => {
    if (loading) notify("Please wait we're processing your request.");
    if (!loading) dismiss();
  }, [loading]);

  return (
    <>
      <button onClick={authenticate}>Sign in with Google</button>
    </>
  );
};

export default SignInWithGoogle;
