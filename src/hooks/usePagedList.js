import { useEffect, useState } from "react";
import { tmdbFetch } from "../api/tmdb";

// Loads a list page by page for the "Load more" button
export const usePagedList = (path) => {
  const [page, setPage] = useState(1);
  const [list, setList] = useState({ items: [], loadedPage: 0, totalPages: 1 });
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    const symbol = path.includes("?") ? "&" : "?";

    tmdbFetch(`${path}${symbol}page=${page}`)
      .then((data) => {
        if (ignore) return;

        setList((old) => {
          // TMDB can repeat an item on two pages, so we skip repeated ids
          const newItems = data.results.filter(
            (item) => !old.items.some((saved) => saved.id === item.id),
          );

          return {
            items: [...old.items, ...newItems],
            loadedPage: page,
            // TMDB does not allow pages above 500
            totalPages: Math.min(data.total_pages, 500),
          };
        });
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, [path, page]);

  return {
    items: list.items,
    error,
    loading: list.loadedPage < page && !error,
    hasMore: list.loadedPage < list.totalPages,
    loadMore: () => setPage(list.loadedPage + 1),
  };
};
