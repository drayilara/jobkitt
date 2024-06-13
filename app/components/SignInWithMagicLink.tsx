'use client';

import React, { useEffect } from 'react';
import { actionCodeSettings, auth } from '@/firebase';
import { useSendSignInLinkToEmail } from 'react-firebase-hooks/auth';
import { auth_listener } from '../context/AuthContext';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import InputField from '@/app/components/InputField';
import useLoadingIndicator from '../hooks/useLoadingIndicator';
import useToast from '../hooks/useToast';

const schema = z.object({
  email: z.string().email('Invalid email address').min(1, 'Email is required'),
});

type FormData = z.infer<typeof schema>;

const SignInWithMagicLink = () => {
  const { user } = auth_listener();

  const toast = useToast();
  const { notify, dismiss } = useLoadingIndicator();

  const [sendSignInLinkToEmail, sending, error] =
    useSendSignInLinkToEmail(auth);

  const authenticate = async (email: string) => {
    try {
      const success = await sendSignInLinkToEmail(email, actionCodeSettings);
      if (success) localStorage.setItem('emailForSignIn', email);
      dismiss();
    } catch (error) {
      toast({ error: error, status: 'error', title: 'Oops' });
      dismiss();
    }
  };

  const verifyAuthentication = async () => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) return;
      try {
        const result = await signInWithEmailLink(
          auth,
          email,
          window.location.href
        );
        if (result) window.localStorage.removeItem('emailForSignIn');
      } catch (error) {
        toast({ error: error, status: 'error', title: 'Oops' });
      }
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const onSubmit = (data: FormData) => {
    authenticate(data.email);
  };

  useEffect(() => {
    if (sending) notify();
    if (!sending) dismiss();
  }, [sending]);

  useEffect(() => {
    if (error) {
      toast({ error: error, status: 'error', title: 'Oops' });
      dismiss();
    }
  }, [error]);

  useEffect(() => {
    verifyAuthentication();
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Component UI goes here */}
      <InputField
        label="Email"
        name="email"
        type="email"
        autoFocus
        register={register('email')}
        error={errors.email?.message}
      />
    </form>
  );
};

export default SignInWithMagicLink;
