import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const title = movie.title ?? movie.name ?? "Untitled movie";
  const releaseYear = movie.release_date?.slice(0, 4);
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <li className="group min-w-0">
      <Link
        to={`/movies/${movie.id}`}
        aria-label={`View details for ${title}`}
        className="block h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-xl hover:shadow-amber-950/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:border-white/10 dark:bg-zinc-900 dark:hover:border-amber-400/50 dark:hover:shadow-black/30"
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${title} poster`}
              loading="lazy"
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-amber-950 p-6 text-center">
              <span className="text-xl font-semibold text-amber-200/80">
                {title}
              </span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />

          {movie.vote_average != null && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-zinc-950/80 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur">
              <span aria-hidden="true">★</span>
              {Number(movie.vote_average).toFixed(1)}
            </span>
          )}
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="line-clamp-2 text-base font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
              {title}
            </h2>
            {releaseYear && (
              <span className="shrink-0 rounded-md bg-amber-400/15 px-2 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
                {releaseYear}
              </span>
            )}
          </div>

          {movie.overview && (
            <p className="line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {movie.overview}
            </p>
          )}

          <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700 transition-colors group-hover:text-amber-600 dark:text-amber-400 dark:group-hover:text-amber-300">
            Explore movie
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
};

export default MovieCard;