import useUser from "./useUser";

const useAI = () => {
  const { user, loading, error } = useUser();

  if (!user && !loading) {
    return {
      canUseAI: false,
      remainingCredits: 0,
      loading: false,
      error: "User not found",
    };
  }

  if (loading) {
    return {
      canUseAI: false,
      remainingCredits: 0,
      loading: true,
      error: null,
    };
  }

  // Check if the user is premium
  const isPremiumUser = user?.isPremiumUser || false;
  const remainingCredits = isPremiumUser ? Infinity : user.aiCredits || 0;
  const canUseAI = isPremiumUser || remainingCredits > 0;

  return { canUseAI, remainingCredits, loading, error };
};

export default useAI;
