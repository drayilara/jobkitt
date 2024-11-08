'use client';

import React from 'react';
import { actionCodeSettings, auth } from '@/firebase';
import { useSendSignInLinkToEmail } from 'react-firebase-hooks/auth';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import InputField from '@/app/components/shared/InputField';
import Button from "@/app/components/shared/Button";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import usePathSegment from '@/app/hooks/usePathSegment';
import {useIsClient} from "@/app/context/IsClientContext";

/* the isClient hook may potentially become a problem in this code. */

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
  const currentPage = usePathSegment(0);
  const isClient = useIsClient()

  const authenticate = async (email: string) => {
    try {
      const success = await sendSignInLinkToEmail(email, actionCodeSettings);
      console.log("success: ", success)
      if (success) {
       isClient && localStorage.setItem(
          "magicLinkEmailAddress",
          email
        );
        router.push('/auth/verify-authentication');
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
        rightIconPath="/assets/icons/envelope.svg"
      />

      <div className="flex flex-col gap-[16px]">
        <Button type="submit" colorScheme="primary">
          Get link
        </Button>
        <p className="text-[#928E9E] text-center font-[500] text-[14px] leading-[21px]">
          {currentPage === "sign-in" ? "Don’t have an account?" : "Already have an account?"}{" "}
          <Link href={currentPage === "sign-in" ? "/sign-up" : "/sign-in"} className="font-[600] text-[#6B41F6]">
            {currentPage === "sign-in" ? "Sign up" : "Sign in"}
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignInWithMagicLink;
