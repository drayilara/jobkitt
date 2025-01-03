import { useState, useEffect } from "react";
import { fetchUserResumes } from "@/app/lib/db";
import { toast } from "react-hot-toast";
import useUser from "@/app/hooks/useUser";

const useFetchUserResumes = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  useEffect(() => {
    if (!user?.uid) return;

    const fetchResumes = async () => {
      setLoading(true);
      try {
        const fetchedResumes = await fetchUserResumes(user.uid);
        setResumes(fetchedResumes);
      } catch (err) {
        toast.error(`Failed to fetch resumes`);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, [user]);

  return { resumes, loading };
};

export default useFetchUserResumes;
