import { Link, useParams } from "react-router";
import { listPath } from "../api/tmdb";
import MediaGrid from "../components/MediaGrid";
import NotFound from "./NotFound";

const titles = {
  trending: "Trending",
  popular: "Popular",
  top_rated: "Top Rated",
  upcoming: "Upcoming",
};

// The "See all" page, for example /browse/movie/popular
const Browse = () => {
  const { type, category } = useParams();

  const validType = type === "movie" || type === "tv";
  const validCategory =
    Object.keys(titles).includes(category) &&
    !(type === "tv" && category === "upcoming");

  if (!validType || !validCategory) return <NotFound />;

  const path = listPath(type, category);
  const label = type === "movie" ? "Movies" : "TV Shows";

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <Link
        to={type === "movie" ? "/movies" : "/tv"}
        className="text-sm font-semibold text-gold hover:underline"
      >
        ← Back to {label}
      </Link>
      <h1 className="mt-3 mb-8 font-display text-3xl font-bold sm:text-5xl">
        {titles[category]} {label}
      </h1>
      <MediaGrid key={path} type={type} path={path} />
    </main>
  );
};

export default Browse;
