import { Link } from "react-router";
import { useTheme } from "../../hooks/useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="border-b border-amber-400/20 bg-white text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-4 sm:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/10 transition-transform group-hover:scale-105">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-6"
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

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 text-sm font-medium sm:gap-8">
            <li>
              <Link
                to="/"
                className="text-amber-400 transition-colors hover:text-amber-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/movies"
                className="text-zinc-600 transition-colors hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-400"
              >
                Movies
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-zinc-600 transition-colors hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-400"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>

        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Switch between dark and light theme"
          aria-pressed={theme === "dark"}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-400/40 bg-zinc-100 px-4 py-2 text-sm font-medium text-amber-800 transition-colors hover:border-amber-500/60 hover:bg-amber-50 dark:border-amber-400/30 dark:bg-zinc-900 dark:text-amber-300 dark:hover:border-amber-400/60 dark:hover:bg-zinc-800"
        >
          <span>{theme === "dark" ? "☀️ Light mode" : "🌙 Dark mode"}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
