
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const Home = () => {
  const api = import.meta.env.VITE_API_URL;
  const apiKey = import.meta.env.VITE_API_KEY;
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      if (!api || !apiKey) {
        setError("VITE_API_URL or VITE_API_KEY is not configured.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${api}/movie/popular?api_key=${apiKey}`,
        );

        if (!response.ok) {
          throw new Error("Could not load popular movies.");
        }

        const data = await response.json();
        setMovies(data.results);
      } catch {
        setError("Could not load popular movies.");
      }

      setLoading(false);
    };

    fetchMovies();
  }, [api, apiKey]);

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:px-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
          Handpicked for your next movie night
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Popular Movies
        </h1>
      </div>

      {loading && <p className="text-zinc-500 dark:text-zinc-400">Loading movies...</p>}
      {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="text-zinc-500 dark:text-zinc-400">No popular movies found.</p>
      )}

      {!error && movies.length > 0 && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </ul>
      )}
    </main>
  );
};

export default Home;