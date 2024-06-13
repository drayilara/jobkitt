'use client';

import { auth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSignOut } from 'react-firebase-hooks/auth';
import PageLoadingIndicator from '../components/PageLoadingIndicator';
import useToast from '../hooks/useToast';

const SignOut = () => {
  const router = useRouter();
  const [signOut, loading, error] = useSignOut(auth);
  const toast = useToast();

  const un_authenticate = async () => {
    try {
      await signOut();
      router.replace('/');
    } catch (error) {
      toast({ error: error, status: 'error', title: 'Oops' });
    }
  };

  useEffect(() => {
    un_authenticate();
  }, []);

  if (loading) return <PageLoadingIndicator />;

  if (error) {
    toast({
      status: 'error',
      title: 'Oops',
      content: 'Try signing out again.',
    });
    router.replace('/');
  }

  return null;
};

export default SignOut;
