import { useState } from "react";
import { imageUrl } from "../../api/tmdb";
import { formatRuntime, getTitle, getYear } from "../../utils/format";
import Modal from "../Modal";

// Prefer an official trailer, then any trailer, then a teaser
const findTrailer = (videos) => {
  const youtube = videos.filter((video) => video.site === "YouTube");

  return (
    youtube.find((video) => video.type === "Trailer" && video.official) ||
    youtube.find((video) => video.type === "Trailer") ||
    youtube.find((video) => video.type === "Teaser")
  );
};

const DetailsHero = ({ item, type }) => {
  const [showTrailer, setShowTrailer] = useState(false);
  const trailer = findTrailer(item.videos?.results || []);
  const title = getTitle(item);

  const facts = [
    getYear(item),
    type === "movie"
      ? formatRuntime(item.runtime)
      : `${item.number_of_seasons} season(s)`,
    item.status,
  ].filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-black text-white">
      {item.backdrop_path && (
        <img
          src={imageUrl(item.backdrop_path, "w1280")}
          alt=""
          className="absolute inset-0 size-full animate-zoom object-cover opacity-40"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl animate-fade-up flex-col items-center gap-8 px-4 py-12 sm:px-8 md:flex-row md:py-20">
        {item.poster_path && (
          <img
            src={imageUrl(item.poster_path)}
            alt={title}
            className="w-56 shrink-0 rounded-2xl border border-amber-300/40 shadow-2xl md:w-72"
          />
        )}

        <div className="text-center md:text-left">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {title}
          </h1>

          {item.tagline && (
            <p className="mt-3 text-lg text-amber-200 italic">{item.tagline}</p>
          )}

          <p className="mt-4 text-sm text-zinc-300">{facts.join(" • ")}</p>

          {item.vote_count > 0 && (
            <p className="mt-3 text-lg font-semibold text-amber-300">
              ★ {item.vote_average.toFixed(1)} / 10
              <span className="ml-2 text-sm font-normal text-zinc-400">
                ({item.vote_count.toLocaleString("en-US")} votes)
              </span>
            </p>
          )}

          <ul className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
            {item.genres.map((genre) => (
              <li
                key={genre.id}
                className="rounded-full border border-amber-300/50 bg-black/40 px-4 py-1 text-sm"
              >
                {genre.name}
              </li>
            ))}
          </ul>

          {item.overview && (
            <>
              <h2 className="mt-6 font-display text-2xl font-semibold">Story</h2>
              <p className="mt-2 max-w-3xl leading-7 text-zinc-200">
                {item.overview}
              </p>
            </>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {trailer && (
              <button
                type="button"
                className="gold-button"
                onClick={() => setShowTrailer(true)}
              >
                ▶ Watch trailer
              </button>
            )}
            {item.homepage && (
              <a
                href={item.homepage}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-amber-300 px-7 py-3 font-semibold transition-all hover:bg-amber-300 hover:text-black"
              >
                Official website
              </a>
            )}
          </div>
        </div>
      </div>

      {showTrailer && (
        <Modal label={`${title} trailer`} onClose={() => setShowTrailer(false)}>
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
            title={`${title} trailer`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full rounded-xl"
          />
        </Modal>
      )}
    </section>
  );
};

export default DetailsHero;
