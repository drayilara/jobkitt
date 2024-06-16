'use client';

import Divider from '../components/shared/Divider';
import SignInWithGoogle from '../components/auth/SignInWithGoogle';
import SignInWithMagicLink from '../components/auth/SignInWithMagicLink';
import AuthenticationLayout from '../layouts/AuthenticationLayout';
import { motion } from 'framer-motion';

const SignOut = () => {
  return (
    <AuthenticationLayout>
      <main className="flex flex-col gap-[48px]">
        <article className="flex flex-col gap-[12px]">
          <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-[#11092D">
            Sign Up for{' '}
            <strong className="bg-red-500 auth_page_clip_text font-[700]">
              free
            </strong>
          </h1>
          <p className="text-[14px] font-[500] leading-[21px] text-[#928E9E]">
            Create a Jobkitt account and supercharge your job application
            process.
          </p>
        </article>

        <SignInWithGoogle />

        <Divider text="Or" />

        <SignInWithMagicLink />
      </main>
    </AuthenticationLayout>
  );
};

export default SignOut;
