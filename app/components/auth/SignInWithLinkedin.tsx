// @ts-nocheck
"use client";

import React from "react";
import Button from "@/app/components/shared/Button";
import axios from "axios";

const client_id = "77kbq7qjigoz3p"
const redirect_uri = "http://localhost:3000/auth/linkedin-callback"

const SignInWithLinkedIn = () => {
  const startLinkedInSignIn = () => {
    const linkedInAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI)}&scope=openid%20profile%20email`;
    window.location.href = linkedInAuthUrl;
  };

  return (
    <Button onClick={startLinkedInSignIn} colorScheme="gray" iconPath="/assets/icons/google.svg"> {/* change the svg later to linkedin svg */}
      Continue with LinkedIn
    </Button>
  );
};

export default SignInWithLinkedIn;
