"use client";

import React, { useEffect } from "react";
import AuthenticationLayout from "@/app/layouts/AuthenticationLayout";
import axios from "axios";
import { auth, firestore } from "@/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { useRouter } from 'next/navigation';

const AuthCallback = () => {
   const router = useRouter();

  const handleLinkedInCallback = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");
    const error = urlParams.get("error");

    console.log("Error: ", error)

    if (error) {
      router.push("/auth/sign-up");
    }

    if (code) {
      try {
        const response = await axios.post('/api/auth/linkedin-callback', { code });
        const { user } = response.data;

        console.log("User: ", user);

        toast.success("Exchange complete")

        // Step 3: Check if user exists in Firestore
        const userDocRef = doc(firestore, "users", user.id);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
          await setDoc(userDocRef, {
            linkedIn: {
              email: user.email,
              displayName: `${user.firstName} ${user.lastName}`,
              profilePicture: user.profilePicture,
              firstName: user.firstName,
              lastName: user.lastName,
            },
            createdAt: new Date(),
            uid: user.id,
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
          });

          router.push("/dashboard");
        } else {
          router.push("/dashboard");
        }
      } catch (error) {
        console.log("Error with LinkedIn sign-in: ", error.message, error.response, error.request);
        router.push("auth/sign-up")
      }
    }
  };

  useEffect(() => {
    handleLinkedInCallback();
  }, []);

  return (
    <AuthenticationLayout>
      <main className="flex flex-col gap-[48px]">
        <article className="flex flex-col gap-[12px]">
          <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-[#11092D]">
            <strong className="bg-red-500 auth_page_clip_text font-[700]">
             We’re completing your authentication
            </strong>
          </h1>
        </article>
      </main>
    </AuthenticationLayout>
  );
};

export default AuthCallback;
