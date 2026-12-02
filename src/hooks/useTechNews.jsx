import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

export default function useTechNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Initial news fetching
  useEffect(() => {
    let isMounted = true;

    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(`${BASE_URL}/tech-news`);

        if (isMounted) {
          setNews(response.data.articles || []);
          setLastUpdated(new Date());
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Failed to fetch technology news"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      isMounted = false;
    };
  }, []);

  // Manually refresh news
  const refreshNews = async () => {
    try {
      setRefreshing(true);
      setError(null);

      const response = await axios.get(
        `${BASE_URL}/tech-news/refresh`
      );

      setNews(response.data.articles || []);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("TECH NEWS REFRESH ERROR:", err);

      setError(
        err.response?.data?.message ||
          "Failed to refresh technology news"
      );
    } finally {
      setRefreshing(false);
    }
  };

  return {
    news,
    loading,
    refreshing,
    error,
    refreshNews,
    lastUpdated,
  };
}