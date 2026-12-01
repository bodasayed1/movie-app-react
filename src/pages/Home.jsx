import { Link } from "react-router";
import PosterWall from "../components/PosterWall";
import GlobalSearch from "../components/GlobalSearch";

const Home = () => {
  return (
    <main className="relative isolate flex min-h-[calc(100svh-64px)] items-center justify-center px-4 py-16">
      <PosterWall />
      <div className="hero-veil absolute inset-0" />

      <div className="relative w-full max-w-4xl text-center">
        <p className="animate-fade-up text-sm font-semibold tracking-[0.3em] text-gold uppercase">
          Movies and TV Shows
        </p>

        <h1 className="mt-4 animate-fade-up font-display text-5xl font-bold [animation-delay:150ms] sm:text-7xl">
          Welcome to <span className="gold-text block">Golden Frame</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl animate-fade-up text-lg text-muted [animation-delay:300ms]">
          Find your next favorite story, watch trailers and meet the cast.
        </p>

        {/* z-10 keeps the search suggestions above the buttons */}
        <div className="relative z-10 mt-8 animate-fade-up [animation-delay:450ms]">
          <GlobalSearch />
        </div>

        <div className="mt-8 flex animate-fade-up flex-col items-center gap-4 [animation-delay:600ms]">
          <Link
            to="/discover"
            className="gold-button w-full max-w-sm text-lg sm:py-4 font-bold"
          >
            Start Discovering
          </Link>

          <div className="flex w-full max-w-sm gap-4">
            <Link to="/movies" className="outline-button flex-1">
              Movies
            </Link>
            <Link to="/tv" className="outline-button flex-1">
              TV Shows
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
