import { useState } from "react";
import { Link } from "react-router";
import { imageUrl, tmdbFetch } from "../api/tmdb";
import { getDetailsLink, getTitle, getYear } from "../utils/format";
import TypeSwitch from "./TypeSwitch";

// Picks a random well rated movie or TV show
const SurprisePick = () => {
  const [type, setType] = useState("movie");
  const [pick, setPick] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const findSomething = async () => {
    setLoading(true);
    setError("");

    try {
      // Choose a random page, then a random item from that page
      const page = Math.floor(Math.random() * 20) + 1;
      const data = await tmdbFetch(
        `/discover/${type}?vote_average.gte=7&vote_count.gte=300&page=${page}`,
      );
      const item = data.results[Math.floor(Math.random() * data.results.length)];

      if (item) {
        setPick({ ...item, type });
      } else {
        setError("Nothing found. Try again.");
      }
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <section className="my-10 rounded-3xl border border-gold/40 bg-surface p-6 text-center sm:p-12">
      <h2 className="gold-text font-display text-3xl font-bold sm:text-4xl">
        Discover something new
      </h2>
      <p className="mt-3 mb-6 text-muted">
        Not sure what to watch? Let Golden Frame choose for you.
      </p>

      <TypeSwitch type={type} onChange={setType} />

      <div className="mt-6">
        <button
          type="button"
          className="gold-button disabled:opacity-60"
          onClick={findSomething}
          disabled={loading}
        >
          {loading ? "Searching..." : "Surprise me"}
        </button>
      </div>

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {pick && (
        <div
          key={pick.id}
          className="mx-auto mt-8 flex max-w-3xl animate-pop flex-col items-center gap-6 text-center sm:flex-row sm:text-left"
        >
          {pick.poster_path && (
            <img
              src={imageUrl(pick.poster_path, "w342")}
              alt={getTitle(pick)}
              className="w-44 shrink-0 rounded-xl shadow-2xl"
            />
          )}
          <div>
            <h3 className="font-display text-2xl font-semibold">
              {getTitle(pick)}
            </h3>
            <p className="mt-1 text-sm text-gold">
              ★ {pick.vote_average.toFixed(1)} • {getYear(pick)}
            </p>
            <p className="mt-3 line-clamp-4 text-muted">{pick.overview}</p>
            <Link
              to={getDetailsLink(pick.type, pick.id)}
              className="outline-button mt-5"
            >
              View details
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default SurprisePick;
