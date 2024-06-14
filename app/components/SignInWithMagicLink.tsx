'use client';

import React, { useEffect } from 'react';
import { actionCodeSettings, auth } from '@/firebase';
import { useSendSignInLinkToEmail } from 'react-firebase-hooks/auth';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import InputField from '@/app/components/InputField';
import Button from './Button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const schema = z.object({
  email: z.string().email('Invalid email address').min(1, 'Email is required'),
});

type FormData = z.infer<typeof schema>;

const SignInWithMagicLink = () => {
  // TODO: Send 'loading' to global loading indicator
  // TODO: Call a toast if 'error' is found
  const router = useRouter();
  const [sendSignInLinkToEmail, loading, error] =
    useSendSignInLinkToEmail(auth);

  const authenticate = async (email: string) => {
    try {
      const success = await sendSignInLinkToEmail(email, actionCodeSettings);
      if (success) {
        localStorage.setItem(
          process.env.NEXT_PUBLIC_MAGIC_LINK_EMAIL_NAME,
          email
        );
        router.push('/verify_authentication');
      }
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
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

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-[48px]"
    >
      <InputField
        label="Email"
        name="email"
        type="email"
        place_holder="example@gmail.com"
        register={register('email')}
        error={errors.email?.message}
        rightIconPath="/assets/icons/user.svg"
      />

      <div className="flex flex-col gap-[16px]">
        <Button type="submit" colorScheme="primary" isGradient>
          Get magic link
        </Button>

        <p className="text-[#928E9E] text-center font-[500] text-[14px] leading-[21px]">
          Don’t have an account?{' '}
          <Link href="/sign_up" className="font-[600] text-[#6B41F6]">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignInWithMagicLink;
