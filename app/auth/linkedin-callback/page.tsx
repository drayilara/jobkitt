"use client";

import React, { useEffect } from "react";
import AuthenticationLayout from "@/app/layouts/AuthenticationLayout";
import axios from "axios";
import { auth, firestore } from "@/firebase";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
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

    /* Store the auth method */
    localStorage.setItem("authProvider", "linkedin");

    // Step 3: Check if user exists in Firestore
    const userDocRef = doc(firestore, "users", user.id);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
      // Create a new user document
      await setDoc(userDocRef, {
        linkedIn: {
          email: user.email,
          displayName: `${user.firstName} ${user.lastName}`,
          profilePicture: user.profilePicture,
          firstName: user.firstName,
          lastName: user.lastName,
          accessToken: user.accessToken,
        },
        createdAt: new Date(),
        uid: user.id,
        boards: [],
        todos: [],
        jobs: [],
        contacts: [],
        docs: [],
      });
    } else {
      // Update the accessToken field of the existing user
      await updateDoc(userDocRef, {
        "linkedIn.accessToken": user.accessToken, // Update only the accessToken field
      });
    }

    router.push("/dashboard");
    } catch (error) {
      console.log("Error with LinkedIn sign-in: ", error);
      router.push("/auth/sign-up");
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
