// @ts-nocheck
"use client";

import React from "react";
import Button from "@/app/components/shared/Button";
import axios from "axios";

const clientId = "77kbq7qjigoz3p";
const clientSecret = "WPL_AP1.EPpqmbySGQ5wcHdp.b5dlHQ==";
const redirectUri = "http://localhost:3000/auth/callback";

const SignInWithLinkedIn = () => {
  const startLinkedInSignIn = () => {
    const linkedInAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=openid%20profile%20email`;
    window.location.href = linkedInAuthUrl;
  };

  return (
    <Button onClick={startLinkedInSignIn} colorScheme="gray" iconPath="/assets/icons/google.svg"> {/* change the svg later to linkedin svg */}
      Continue with LinkedIn
    </Button>
  );
};

export default SignInWithLinkedIn;
