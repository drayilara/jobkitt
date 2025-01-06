import { useState, useEffect } from "react";
import { firestore } from "@/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const useUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUserData = async (userId) => {
    try {
      const userDocRef = doc(firestore, "users", userId);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        const isPremiumUser = userData.subscription?.core.plan ? true : false;
        const plan = userData.subscription?.core.plan; // Plan type
        const createdAt = userData.createdAt.toDate(); // Ensure it is a Date object
        console.log("Saved createdAt", createdAt);
        const currentDate = new Date();
        const trialPeriodDays = 7;
        const isTrialExpired =
          /* @ts-ignore */
          (currentDate - createdAt) / (1000 * 60 * 60 * 24) > trialPeriodDays;

        setUser({
          uid: userId,
          ...userData,
          isPremiumUser,
          plan,
          isTrialExpired,
        });
        setError(null);
      } else {
        setError("No user data found");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const auth = getAuth();
    const linkedinUserId = localStorage.getItem("linkedInUserId");
    const provider = localStorage.getItem("authProvider");

    if (provider === "firebase") {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          fetchUserData(currentUser.uid);
        } else {
          setError("No user signed in");
          setLoading(false);
        }
      });

      return () => unsubscribe();
    }

    if (provider === "linkedin" && linkedinUserId) {
      fetchUserData(linkedinUserId);
    }
  }, []);

  return { user, loading, error };
};

export default useUser;
