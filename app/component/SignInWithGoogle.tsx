'use client';

import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth } from '@/firebase';
import { authState } from '@/app/context/AuthContext';
import { useSignOut } from 'react-firebase-hooks/auth';

const SignInWithGoogle = () => {
  const [loading, setLoading] = useState(false);

  const { user } = authState();

  const [signOut, signOutLoading, signOutError] = useSignOut(auth);

  const authenticate = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      const response = await signInWithPopup(auth, provider);
      console.log({ response });
      setLoading(false);
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
      setLoading(false);
    }
  };

  const unAuthenticate = async () => {
    try {
      await signOut();
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
    }
  };

  return (
    <div className="flex gap-2 items-center justify-start">
      {!user && (
        <button
          onClick={user ? undefined : authenticate}
          className="transition-all bg-blue-500 hover:bg-blue-600 active:bg-blue-700 rounded-md p-3 px-5"
        >
          {!user && loading && 'Please wait...'}

          {!user && !loading && 'Sign in with Google'}

          {user && !loading && 'Authenticated already!'}
        </button>
      )}

      {user && (
        <button
          type="button"
          onClick={!user ? undefined : unAuthenticate}
          className="my-2 transition-all bg-red-500 hover:bg-red-600 active:bg-red-700 rounded-md p-3 px-5"
        >
          {user && signOutLoading && 'Please wait...'}
          {user && !signOutLoading && 'Sign out'}
          {!user && !signOutLoading && 'Not authenticated!'}
        </button>
      )}
    </div>
  );
};

export default SignInWithGoogle;
