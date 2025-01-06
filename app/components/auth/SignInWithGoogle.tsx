// @ts-nocheck
"use client";

import React from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, firestore } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import Button from "@/app/components/shared/Button";
import useNavigation from "@/app/hooks/useNavigation";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const SignInWithGoogle = () => {
  const router = useRouter();

  /* Ideally fetch the latest board and push here. */

  const authenticate = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const isNewUser = result._tokenResponse.isNewUser;

      localStorage.setItem("authProvider", "firebase");

      if (isNewUser) {

        try {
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
          aiCredits: 10,
          uid: user.uid,
          boards: [],
          todos: [],
          jobs: [],
          contacts: [],
          docs: [],
         });
        } catch (docError) {
          console.error("Failed to set user document: ", docError);
          toast.error("Failed to set up your account. Please try again.");
          return;
        }
      }

      router.push("/resume-builder/dashboard");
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
