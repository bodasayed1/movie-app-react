import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import SearchInput from "./SearchInput";
import MediaGrid from "./MediaGrid";
import MediaRow from "./MediaRow";
import FilterSection from "./FilterSection";
import SectionTitle from "./SectionTitle";

// Shared layout of the Movies page and the TV Shows page
const CatalogPage = ({ type, title, subtitle }) => {
  const [query, setQuery] = useState("");
  const search = useDebounce(query.trim());
  const searchPath = `/search/${type}?query=${encodeURIComponent(search)}`;
  const label = type === "movie" ? "Movies" : "TV Shows";
  const isSearching = query.trim() && search;

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-8">
      <div className="animate-fade-up py-12 text-center">
        <h1 className="gold-text font-display text-4xl font-bold sm:text-6xl">
          {title}
        </h1>
        <p className="mt-3 mb-8 text-muted">{subtitle}</p>
        <div className="mx-auto max-w-2xl text-left">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder={`Search ${label}...`}
          />
        </div>
      </div>

      {isSearching ? (
        <section>
          <div className="mb-6">
            <SectionTitle>Results for “{search}”</SectionTitle>
          </div>
          <MediaGrid key={searchPath} type={type} path={searchPath} />
        </section>
      ) : (
        <>
          <MediaRow title="Trending" type={type} category="trending" />
          <MediaRow title="Popular" type={type} category="popular" />
          <MediaRow title="Top Rated" type={type} category="top_rated" />
          <FilterSection type={type} />
        </>
      )}
    </main>
  );
};

export default CatalogPage;
