'use client';

import { auth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useSignOut as useSignOutFunction } from 'react-firebase-hooks/auth';

const useSignOut = async () => {
  const router = useRouter();
  const [signOut, loading, error] = useSignOutFunction(auth);

  try {
    await signOut();
    router.replace('/');
  } catch (error) {
    // TODO: Add a toast component
  }
};

export default useSignOut;
