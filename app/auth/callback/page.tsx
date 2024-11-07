"use client"

import React, {useEffect} from 'react';
import AuthenticationLayout from '@/app/layouts/AuthenticationLayout';
import SignInWithGoogle from '@/app/components/auth/SignInWithGoogle';
import SignInWithMagicLink from '@/app/components/auth/SignInWithMagicLink';
import Divider from '@/app/components/shared/Divider';

const clientId = "77obya6o7r99gm";
const clientSecret = "WPL_AP1.ZpowGfO3JoVXaH0H.lnmAGg==";
const redirectUri = "http://localhost:3000/auth/callback";

const AuthCallback = () => {

  const handleLinkedInCallback = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");

    if (code) {
      try {
        // Step 1: Exchange the authorization code for an access token
        const tokenResponse = await axios.post(
          "https://www.linkedin.com/oauth/v2/accessToken",
          null,
          {
            params: {
              grant_type: "authorization_code",
              code: code,
              redirect_uri: redirectUri,
              client_id: clientId,
              client_secret: clientSecret,
            },
          }
        );

        const accessToken = tokenResponse.data.access_token;

        // Step 2: Retrieve user profile data from LinkedIn
        const profileResponse = await axios.get(
          "https://api.linkedin.com/v2/me",
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );

        const emailResponse = await axios.get(
          "https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))",
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );

        const linkedInUser = {
          id: profileResponse.data.id,
          firstName: profileResponse.data.localizedFirstName,
          lastName: profileResponse.data.localizedLastName,
          profilePicture:
            profileResponse.data.profilePicture["displayImage~"].elements[0]
              .identifiers[0].identifier,
          email: emailResponse.data.elements[0]["handle~"].emailAddress,
        };

        // Step 3: Check if user exists in Firestore
        const userDocRef = doc(firestore, "users", linkedInUser.id);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
          // New user, save data to Firestore
          await setDoc(userDocRef, {
            linkedIn: {
              email: linkedInUser.email,
              displayName: `${linkedInUser.firstName} ${linkedInUser.lastName}`,
              profilePicture: linkedInUser.profilePicture,
              firstName: linkedInUser.firstName,
              lastName: linkedInUser.lastName,
            },
            createdAt: new Date(),
            uid: linkedInUser.id,
            boards: [],
            todos: [],
            jobs: [],
            contacts: [],
            docs: [],
          });

          navigateTo("/resume-builder"); // Redirect new user to resume builder
        } else {
          // Existing user, redirect to dashboard
          navigateTo("/dashboard");
        }
      } catch (error) {
        console.log("Error with LinkedIn sign-in: ", error);
        toast.error("There was a problem, please try again.");
      }
    }
  };

  useEffect(() => {
    // Check if we are on the callback page to handle LinkedIn OAuth
    handleLinkedInCallback();
  }, []);
  return (
    <AuthenticationLayout>
      <main className="flex flex-col gap-[48px]">
        <article className="flex flex-col gap-[12px]">
          <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-[#11092D">
            We’re{' '}
            <strong className="bg-red-500 auth_page_clip_text font-[700]">
              glad you’re back
            </strong>
          </h1>
          <p className="text-[14px] font-[500] leading-[21px] text-[#928E9E]">
            Pick up from exactly where you left off and get back on track.
          </p>
        </article>
      </main>
    </AuthenticationLayout>
  );
};

export default AuthCallback;
