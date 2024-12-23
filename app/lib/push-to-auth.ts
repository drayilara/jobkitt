import { useRouter } from "next/navigation";

const usePushToAuth = (page) => {
  const router = useRouter();

  const pushToAuth = () => {
    router.push(`auth/${page}`);
  };

  return pushToAuth;
};

export default usePushToAuth;
