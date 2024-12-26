"use client"
import { useRouter } from "next/navigation";
import {auth} from "@/firebase";


const useGlobalSignOut = () => {
  const router = useRouter();

  const globalSignOut = async (user = null) => {
    const provider = localStorage.getItem("authProvider");

    if (!provider) {
      console.log("No provider found for the current session.");
      router.push("/auth/sign-in");
      return;
    }

    if (provider === "firebase") {
      try {
        await auth.signOut();
        console.log("User logged out from Firebase.");
        router.push("/auth/sign-in");
        return;
      } catch (error) {
        console.error("Error logging out from Firebase: ", error);
        return;
      }
    }

    if (provider === "linkedin") {
      try {
        const accessToken = user?.linkedIn?.accessToken;
        if (!accessToken) {
          throw new Error("LinkedIn access token is missing");
        }

        await linkedInSignOut(accessToken);
        console.log("Logged out of LinkedIn.");
        router.push("/auth/sign-in");
        return;
      } catch (error) {
        console.error("Error logging out from LinkedIn: ", error);
        return;
      }
    }

    console.log(`Provider "${provider}" is not supported.`);
    router.push("/auth/sign-in");
  };

  return globalSignOut;
};

export default useGlobalSignOut;



