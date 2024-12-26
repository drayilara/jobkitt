"use client"

import React, { useEffect } from "react";
import AuthenticationLayout from "@/app/layouts/AuthenticationLayout";
import SignInWithGoogle from "@/app/components/auth/SignInWithGoogle";
import SignInWithMagicLink from "@/app/components/auth/SignInWithMagicLink";
import SignInWithLinkedIn from "@/app/components/auth/SignInWithLinkedin";
import Divider from "@/app/components/shared/Divider";


const SignIn = () => {

  return (
    <AuthenticationLayout>
      <main className="flex flex-col gap-[48px]">
        <article className="flex flex-col gap-[12px]">
          <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-[#11092D">
            We’re{" "}
            <strong className="bg-red-500 auth_page_clip_text font-[700]">
              glad you’re back
            </strong>
          </h1>
          <p className="text-[14px] font-[500] leading-[21px] text-[#928E9E]">
            Pick up from exactly where you left off and get back on track.
          </p>
        </article>

        <SignInWithGoogle />
        {/* <SignInWithLinkedIn /> */}

        <Divider text="Or" />

        <SignInWithMagicLink />
      </main>
    </AuthenticationLayout>
  );
};

export default SignIn;
