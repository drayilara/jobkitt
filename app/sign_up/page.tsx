'use client';

import { auth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSignOut } from 'react-firebase-hooks/auth';

/* THIS SHOULD NOT BE A PAGE BUT A HANDLER, PLESE MOVE IT TO THE APPROPRIATE PLACE OR MAKE IT A HELPER */
const SignOut = () => {
  const router = useRouter();
  const [signOut, loading, error] = useSignOut(auth);

  const unAuthenticate = async () => {
    try {
      await signOut();
      router.replace('/');
    } catch (error) {
      // TODO: Add a toast component
    }
  };

  useEffect(() => {
    unAuthenticate();
  }, []);

  // TODO: Visualize loading state and potential error
  return null;
};

export default SignOut;
