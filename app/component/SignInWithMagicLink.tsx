import React, { useEffect, useState } from 'react';
import { actionCodeSettings, auth } from '@/firebase';
import {
  useSendSignInLinkToEmail,
  useSignOut,
} from 'react-firebase-hooks/auth';
import { authState } from '../context/AuthContext';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';

const SignInWithMagicLink = () => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const { user } = authState();

  const [sendSignInLinkToEmail, sending, error] =
    useSendSignInLinkToEmail(auth);

  const [signOut, loading] = useSignOut(auth);

  const authenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await sendSignInLinkToEmail(email, actionCodeSettings);
      setSuccess(result);
      if (result) {
        setEmail('');
        localStorage.setItem('emailForSignIn', email);
      }
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
    }
  };

  const unAuthenticate = async () => {
    try {
      await signOut();
    } catch (error) {
      // TODO: Add a toast component
      console.log({ error });
    }
  };

  const verifyLogin = async () => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) return;

      try {
        const result = await signInWithEmailLink(
          auth,
          email,
          window.location.href
        );
        console.log({ result });
        if (result) window.localStorage.removeItem('emailForSignIn');
      } catch (error) {
        // TODO: Add a toast component
        console.log({ error });
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  useEffect(() => {
    verifyLogin();
  }, []);

  return (
    <div className="w-full">
      <form className="">
        <label htmlFor="email" className="">
          Sign in with your email
        </label>
        <input
          type="email"
          id="email"
          value={!user ? email : ''}
          onChange={handleChange}
          className="mt-1 py-3 px-4 rounded-md w-full text-black"
          placeholder="eg. someone@somewhere.com"
          required
        />
        <div className="flex gap-2 items-center justify-start">
          {!user && (
            <button
              type="submit"
              onClick={user ? undefined : authenticate}
              className="my-2 transition-all bg-blue-500 hover:bg-blue-600 active:bg-blue-700 rounded-md p-3 px-5"
            >
              {!user && sending && 'Please wait...'}
              {!user && !sending && 'Get link'}
              {user && !sending && 'Authenticated already!'}
            </button>
          )}

          {user && (
            <button
              type="button"
              onClick={!user ? undefined : unAuthenticate}
              className="my-2 transition-all bg-red-500 hover:bg-red-600 active:bg-red-700 rounded-md p-3 px-5"
            >
              {user && loading && 'Please wait...'}
              {user && !loading && 'Sign out'}
              {!user && !loading && 'Not authenticated!'}
            </button>
          )}
        </div>

        {!user && error && <p className="text-red-500">{error?.message}</p>}
        {!user && success && (
          <p className="text-green-500">
            Success! check your email for the link.
          </p>
        )}
        {user && <p className="text-blue-100">A user is signed in already!</p>}
      </form>
    </div>
  );
};

export default SignInWithMagicLink;
