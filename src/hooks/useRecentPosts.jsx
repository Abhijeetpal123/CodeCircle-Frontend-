import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

export default function useRecentPosts() {
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchRecentPosts = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/post`, {
          withCredentials: true,
        });

        const sortedPosts = [...response.data].sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );

        if (isMounted) {
          setRecentPosts(sortedPosts.slice(0, 3));
        }
      } catch (error) {
        console.error(
          "RECENT POSTS ERROR:",
          error.response?.data || error.message
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchRecentPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return { recentPosts, loading };
}