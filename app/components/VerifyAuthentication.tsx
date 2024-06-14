"use client";

import React, { useEffect, useState } from "react";
import Button from "./Button";
import { useRouter } from "next/navigation";
import { useSendSignInLinkToEmail } from "react-firebase-hooks/auth";
import { actionCodeSettings, auth } from "@/firebase";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { useIsClient } from "../context/IsClientContext";

const VerifyAuthentication = () => {
  const [render, setRender] = useState(false);
  const isClient = useIsClient();
  const router = useRouter();
  const email =
    isClient &&
    localStorage.getItem(process.env.NEXT_PUBLIC_MAGIC_LINK_EMAIL_NAME);

  // TODO: Send 'loading' to global loading indicator
  // TODO: Call a toast if 'error' is found
  const [sendSignInLinkToEmail, loading, error] =
    useSendSignInLinkToEmail(auth);

  const send_magic_link = async (email: string) => {
    try {
      const success = await sendSignInLinkToEmail(email, actionCodeSettings);
      if (success) {
        isClient &&
          localStorage.setItem(
            process.env.NEXT_PUBLIC_MAGIC_LINK_EMAIL_NAME,
            email
          );
        //TODO: Probably show a toast to tell them link has been sent
      }
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
    }
  };

  const verify_authentication = async () => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email =
        isClient &&
        localStorage.getItem(process.env.NEXT_PUBLIC_MAGIC_LINK_EMAIL_NAME);
      if (!email) return;
      try {
        const result = await signInWithEmailLink(
          auth,
          email,
          window.location.href
        );
        if (result) {
          isClient &&
            localStorage.removeItem(
              process.env.NEXT_PUBLIC_MAGIC_LINK_EMAIL_NAME
            );
          router.replace("/");
        }
      } catch (error) {
        // TODO: Add a toast component
        console.log({ error });
      }
    }
  };

  useEffect(() => {
    if (!email) router.back();
    // TODO: Probably show a toast to tell them email not found
  }, [email]);

  useEffect(() => {
    verify_authentication();
  }, []);

  /* Rerender the component when the client code has been shipped - localStorage is now available */
  useEffect(() => {
    setRender(!render);
  }, [isClient]);

  return (
    <div className="flex flex-col gap-[48px]">
      <article className="flex flex-col gap-[12px]">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-[#11092D">
          Check your{" "}
          <strong className="bg-red-500 auth_page_clip_text font-[700]">
            inbox
          </strong>
        </h1>
        <p className="text-[14px] font-[500] leading-[21px] text-[#928E9E]">
          We have sent a magic link to{" "}
          <strong className="font-[500] text-[#11092D]">{email}</strong>, click
          on that link to sign in or sign up for Jobkitt. Link expires in 24
          hours.
        </p>
      </article>

      <p className="text-[#928E9E] font-[500] text-[14px] leading-[21px]">
        Couldn’t find the link?{" "}
        <button
          type="button"
          onClick={() => send_magic_link(email)}
          className="underline font-[600] text-[#6B41F6]"
        >
          Resend Link
        </button>
      </p>

      <Button
        onClick={router.back}
        type="submit"
        colorScheme="primary"
        isGradient
      >
        Change email
      </Button>
    </div>
  );
};

export default VerifyAuthentication;
