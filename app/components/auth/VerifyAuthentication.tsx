"use client";

import React, { useEffect, useState } from "react";
import Button from "@/app/components/shared/Button";
import { useRouter } from "next/navigation";
import { useSendSignInLinkToEmail } from "react-firebase-hooks/auth";
import { actionCodeSettings, auth, firestore as db } from "@/firebase";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

const VerifyAuthentication = () => {
  const router = useRouter();
  const [email, setEmail] = useState(null);
  const [sendSignInLinkToEmail, loading, error] =
    useSendSignInLinkToEmail(auth);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedEmail = localStorage.getItem("magicLinkEmailAddress");
      if (storedEmail) {
        setEmail(storedEmail);
      } else {
        router.back();
        // Optionally, show a toast to inform the user that the email was not found
      }
    }
  }, []);

  const send_magic_link = async (email: string) => {
    try {
      const success = await sendSignInLinkToEmail(email, actionCodeSettings);
      if (success) {
        localStorage.setItem("magicLinkEmailAddress", email);
        // TODO: Probably show a toast to tell them the link has been sent
      }
    } catch (error) {
      console.log({ error });
    }
  };

  const verify_authentication = async () => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      if (!email) return;

      try {
        const result = await signInWithEmailLink(
          auth,
          email,
          window.location.href
        );
        if (result) {
          const user = result.user;
          const userDocRef = doc(db, "users", user.uid);
          const userDoc = await getDoc(userDocRef);

          // Check if the user is new by looking for the user document
          if (!userDoc.exists()) {
            const newUserPayload = {
              google: {
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                providerId: user.providerData[0]?.providerId || "email",
              },
              createdAt: new Date().toISOString(),
              uid: user.uid,
              boards: [],
              todos: [],
              jobs: [],
              contacts: [],
              docs: [],
              // Payment-related fields
              stripeCustomerId: null, // Will be updated when a Stripe customer is created
              accessStarted: null, // Will be updated when access is granted
              accessExpires: null, // Will be updated based on the plan purchased
              activeAccess: false, // Initial value is false; updated upon payment
              subscriptionIdForAnnualSubscribers: null, // For annual subscriptions only
              planType: null, // "3-month", "6-month", "4-weeks", "annual", or "resource-only"
              paymentHistory: [], // Will be populated with payment IDs over time
              resources: [], // Will store purchased resources with details
              lastPaymentDate: null,
            };

            await setDoc(userDocRef, newUserPayload);
            console.log("New user added to Firestore:", newUserPayload);
          } else {
            console.log("Existing user:", userDoc.data());
          }

          localStorage.removeItem("magicLinkEmailAddress");
          router.replace("/dashboard");
        }
      } catch (error) {
        console.log({ error });
        // Optionally, add a toast component to display the error
      }
    } else {
      console.log("Invalid sign-in link");
    }
  };

  useEffect(() => {
    if (email) {
      verify_authentication();
    }
  }, [email]);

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

      <Button onClick={router.back} type="submit" colorScheme="primary">
        Change email
      </Button>
    </div>
  );
};

export default VerifyAuthentication;
