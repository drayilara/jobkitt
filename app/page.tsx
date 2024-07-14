"use client"
import { useSignOut } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';

export default function Home() {
  const [signOut, loading, error] = useSignOut(auth);

  const handleSignOut = async () => {
    try {
      await signOut();
      console.log("Sign out complete");
    } catch (e) {
      console.log("Error signing out: ", e);
    }
  };

  return (
    <div>
      <h1>This is the landing page</h1>
      <button onClick={handleSignOut}>Sign out</button>
    </div>
  );
}
