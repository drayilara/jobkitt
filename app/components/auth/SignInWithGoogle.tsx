// @ts-nocheck
"use client";

import React from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, firestore } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import Button from "@/app/components/shared/Button";
import useNavigation from "@/app/hooks/useNavigation";
import toast from "react-hot-toast";

const SignInWithGoogle = () => {
  const navigateTo = useNavigation();

  /* Ideally fetch the latest board and push here. */

  const authenticate = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const isNewUser = result._tokenResponse.isNewUser;

      if (isNewUser) {
        const user = result.user;
        const userDocRef = doc(firestore, "users", user.uid);
        await setDoc(userDocRef, {
          google: {
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            providerId: result.providerId,
            federatedId: result._tokenResponse.federatedId,
            firstName: result._tokenResponse.firstName,
            fullName: result._tokenResponse.fullName,
            lastName: result._tokenResponse.lastName,
            oauthAccessToken: result._tokenResponse.oauthAccessToken,
            oauthExpireIn: result._tokenResponse.oauthExpireIn,
            refreshToken: result._tokenResponse.refreshToken,
          },
          createdAt: new Date(),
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
        });

        navigateTo("/resume-builder");
      } else {
        navigateTo("/dashboard");
      }
    } catch (error) {
      console.log("Error with Google sign in: ", error);
      toast.error("There was a problem, please try again.");
    }
  };

  return (
    <Button
      onClick={authenticate}
      colorScheme="gray"
      iconPath="/assets/icons/google.svg"
    >
      Continue with Google
    </Button>
  );
};

export default SignInWithGoogle;
