import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { imageUrl } from "../api/tmdb";
import { useDebounce } from "../hooks/useDebounce";
import { useFetch } from "../hooks/useFetch";
import { getDetailsLink, getTitle, getYear } from "../utils/format";
import SearchInput from "./SearchInput";

// Searches movies and TV shows together and shows live suggestions
const GlobalSearch = ({ inputRef }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const search = useDebounce(query.trim());

  const { data, loading, error } = useFetch(
    search ? `/search/multi?query=${encodeURIComponent(search)}` : null,
  );

  // True while we wait for the user to stop typing
  const waiting = search !== query.trim() || loading;

  // The multi search also returns people, so we remove them
  const results = data?.results
    .filter((item) => item.media_type !== "person")
    .slice(0, 8);

  // Close the list when the user clicks outside of it
  useEffect(() => {
    const handleClick = (event) => {
      if (!boxRef.current.contains(event.target)) setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative mx-auto w-full max-w-2xl text-left"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <SearchInput
        value={query}
        onChange={(value) => {
          setQuery(value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Search movies and TV shows..."
        inputRef ={inputRef}
      />

      {open && query.trim() && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-96 animate-pop overflow-y-auto rounded-2xl border border-line bg-surface p-2 text-ink shadow-2xl">
          {waiting && <p className="p-4 text-muted">Searching...</p>}
          {!waiting && error && <p className="p-4 text-red-500">{error}</p>}
          {!waiting && results?.length === 0 && (
            <p className="p-4 text-muted">No results found.</p>
          )}

          {!waiting &&
            results?.map((item) => (
              <Link
                key={`${item.media_type}-${item.id}`}
                to={getDetailsLink(item.media_type, item.id)}
                className="flex items-center gap-4 rounded-xl p-2 transition-all hover:bg-gold/15"
              >
                {item.poster_path ? (
                  <img
                    src={imageUrl(item.poster_path, "w92")}
                    alt=""
                    className="h-16 w-11 shrink-0 rounded-md object-cover"
                  />
                ) : (
                  <span className="h-16 w-11 shrink-0 rounded-md bg-line" />
                )}
                <span className="min-w-0">
                  <span className="block truncate font-semibold">
                    {getTitle(item)}
                  </span>
                  <span className="text-xs text-muted">
                    {item.media_type === "movie" ? "Movie" : "TV Show"}
                    {getYear(item) && ` • ${getYear(item)}`}
                  </span>
                </span>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
