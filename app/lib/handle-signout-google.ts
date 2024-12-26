import { useSignOut } from 'react-firebase-hooks/auth';
import { auth } from '@/firebase';
import toast from 'react-hot-toast';

 const handleSignOutGoogle = async () => {
    const [signOut, loading, error] = useSignOut(auth);
     
    try {
      await signOut();
      console.log("Sign out complete");
    } catch (e) {
      console.log("Error signing out: ", e);
      toast.error("There was an error, please try again");
    }
  };


export default handleSignOutGoogle;