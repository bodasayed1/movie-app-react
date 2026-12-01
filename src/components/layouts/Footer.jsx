
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="border-t border-amber-400/20 bg-white text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-lg bg-amber-400 text-zinc-950">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                >
                  <path
                    d="M4 7.5h16v12H4v-12Zm0 0 3-4h13l-3 4M8 3.5l3 4m1-4 3 4m1-4 3 4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <span>
                Boda&apos;s<span className="text-amber-400">Movies</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Your next favorite movie is just a little further down the list.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <li>
                <Link to="/" className="transition-colors hover:text-amber-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/movies" className="transition-colors hover:text-amber-400">
                  Movies
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-amber-400">
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Boda&apos;sMovies. All rights reserved.</p>
          <p>Made for movie lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;