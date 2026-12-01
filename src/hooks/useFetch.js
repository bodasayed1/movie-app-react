import { useEffect, useState } from "react";
import { tmdbFetch } from "../api/tmdb";

// Loads data from TMDB. Pass null as the path to load nothing.
export const useFetch = (path) => {
  const [result, setResult] = useState({ path: null, data: null, error: "" });

  useEffect(() => {
    if (!path) return;

    // Ignore an old answer if the path changed before it arrived
    let ignore = false;

    tmdbFetch(path)
      .then((data) => {
        if (!ignore) setResult({ path, data, error: "" });
      })
      .catch((error) => {
        if (!ignore) setResult({ path, data: null, error: error.message });
      });

    return () => {
      ignore = true;
    };
  }, [path]);

  // We are loading while the saved result belongs to a different path
  const loading = Boolean(path) && result.path !== path;

  return {
    data: loading ? null : result.data,
    error: loading ? "" : result.error,
    loading,
  };
};
