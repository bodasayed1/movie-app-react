import { useEffect, useState } from "react";
import { Link } from "react-router";
import { imageUrl } from "../api/tmdb";
import { useFetch } from "../hooks/useFetch";
import { getDetailsLink, getTitle, getYear } from "../utils/format";
import ErrorMessage from "./ErrorMessage";
import { Spinner } from "./Loader";

// Big slider that shows the top trending movies
const HeroSlider = () => {
  const { data, loading, error } = useFetch("/trending/movie/week");
  const [index, setIndex] = useState(0);

  const slides = data?.results.filter((item) => item.backdrop_path).slice(0, 5);
  const total = slides?.length || 0;

  // Move to the next slide after 7 seconds
  useEffect(() => {
    if (total === 0) return;

    const timer = setTimeout(() => setIndex((index + 1) % total), 8000);
    return () => clearTimeout(timer);
  }, [index, total]);

  if (loading) {
    return (
      <div className="min-h-[70vh]">
        <Spinner />
      </div>
    );
  }
  if (error) return <ErrorMessage message={error} />;
  if (total === 0) return null;

  const movie = slides[index];

  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-black text-white">
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.id}
          src={imageUrl(slide.backdrop_path, "w1280")}
          alt=""
          className={`absolute inset-0 size-full object-cover transition-all duration-1000 ${
            slideIndex === index ? "animate-zoom opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-black/10" />

      {/* The key restarts the animation every time the movie changes */}
      <div
        key={movie.id}
        className="relative mx-auto w-full max-w-7xl animate-fade-up px-4 pt-24 pb-16 sm:px-8"
      >
        <p className="mb-3 text-sm font-semibold tracking-widest text-amber-300 uppercase">
          Trending this week
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold sm:text-6xl">
          {getTitle(movie)}
        </h1>
        <p className="mt-4 text-sm text-amber-200">
          ★ {movie.vote_average.toFixed(1)} • {getYear(movie)}
        </p>
        <p className="mt-4 line-clamp-3 max-w-2xl text-zinc-200">
          {movie.overview}
        </p>
        <Link
          to={getDetailsLink("movie", movie.id)}
          className="gold-button mt-6"
        >
          View details
        </Link>

        <div className="mt-8 flex gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${getTitle(slide)}`}
              onClick={() => setIndex(slideIndex)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-500 ${
                slideIndex === index ? "w-10 bg-amber-300" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
