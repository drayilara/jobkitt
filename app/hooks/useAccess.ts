import useUser from "./useUser";

const useAccess = () => {
  const { user, loading } = useUser();

  if (loading) return { canAccess: false, loading };

  if (!user) return { canAccess: false, loading: false };

  const canAccess = user.isPremiumUser || !user.isTrialExpired;

  return { canAccess, loading: false };
};

export default useAccess;
