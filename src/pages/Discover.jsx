import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import HeroSlider from "../components/HeroSlider";
import GlobalSearch from "../components/GlobalSearch";
import MediaRow from "../components/MediaRow";
import SurprisePick from "../components/SurprisePick";

const rows = [
  { title: "Trending Movies", type: "movie", category: "trending" },
  { title: "Trending TV Shows", type: "tv", category: "trending" },
  { title: "Popular Movies", type: "movie", category: "popular" },
  { title: "Popular TV Shows", type: "tv", category: "popular" },
  { title: "Top Rated Movies", type: "movie", category: "top_rated" },
  { title: "Top Rated TV Shows", type: "tv", category: "top_rated" },
  { title: "Upcoming Movies", type: "movie", category: "upcoming" },
];

const Discover = () => {
  const location = useLocation();
  const inputRef = useRef(null);

  // Runs when the header search icon opens this page, or is clicked again
  useEffect(() => {
    if (location.state?.focusSearch) {
      inputRef.current.focus({ preventScroll: true });
      inputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [location]);

  return (
    <main>
      <HeroSlider />

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
        <div className="relative z-20 py-8">
          <GlobalSearch inputRef={inputRef} />
        </div>

        {rows.map((row) => (
          <MediaRow key={row.title} {...row} />
        ))}

        <SurprisePick />
      </div>
    </main>
  );
};

export default Discover;