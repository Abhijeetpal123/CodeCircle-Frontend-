import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const useProfileData = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        setLoading(true);
        setLoadError(null);

        const response = await axios.get(`${BASE_URL}/profile/view`, {
          withCredentials: true,
        });

        setProfile(response.data);
      } catch (err) {
        console.error("PROFILE FETCH ERROR:", err);

        setLoadError(
          err.response?.data?.message ||
            "Couldn't load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  return { profile, setProfile, loading, loadError };
};

export default useProfileData;