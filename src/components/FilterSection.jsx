import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import MediaGrid from "./MediaGrid";
import SectionTitle from "./SectionTitle";

// The "Discover" section with genre, rating and sort filters
const FilterSection = ({ type }) => {
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("popularity.desc");
  const genres = useFetch(`/genre/${type}/list`);

  // Movies and TV shows use different names for the date
  const dateField = type === "movie" ? "primary_release_date" : "first_air_date";

  // URLSearchParams turns these values into "name=value&name=value"
  const params = new URLSearchParams({
    sort_by: sort === "newest" ? `${dateField}.desc` : sort,
  });

  if (genre) params.set("with_genres", genre);
  if (rating) params.set("vote_average.gte", rating);

  // Hide titles that only have a few votes when rating matters
  if (rating || sort === "vote_average.desc") {
    params.set("vote_count.gte", "200");
  }

  // "Newest" should not show titles that are not released yet
  if (sort === "newest") {
    params.set(`${dateField}.lte`, new Date().toISOString().slice(0, 10));
  }

  const path = `/discover/${type}?${params}`;

  const selectClass =
    "select-arrow w-full cursor-pointer rounded-xl  border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-all focus:border-gold ";

  return (
    <section className="py-8">
      <SectionTitle>Discover</SectionTitle>

      <div className="my-6 grid gap-4 sm:grid-cols-3">
        <label className="space-y-2 text-sm font-medium text-muted">
          <span>Genre</span>
          <select
            className={selectClass}
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            <option value="" className="pe-">All genres</option>
            {genres.data?.genres.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-muted">
          <span>Rating</span>
          <select
            className={selectClass}
            value={rating}
            onChange={(event) => setRating(event.target.value)}
          >
            <option value="">Any rating</option>
            <option value="8">8 and above</option>
            <option value="7">7 and above</option>
            <option value="6">6 and above</option>
            <option value="5">5 and above</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-muted">
          <span>Sort by</span>
          <select
            className={selectClass}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="popularity.desc">Most popular</option>
            <option value="vote_average.desc">Highest rated</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>

      {/* A new key resets the grid to page 1 when a filter changes */}
      <MediaGrid key={path} type={type} path={path} />
    </section>
  );
};

export default FilterSection;
