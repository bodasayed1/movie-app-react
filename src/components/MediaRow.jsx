import { useRef } from "react";
import { Link } from "react-router";
import { useFetch } from "../hooks/useFetch";
import MediaCard from "./MediaCard";
import SectionTitle from "./SectionTitle";
import ErrorMessage from "./ErrorMessage";
import Reveal from "./Reveal";
import { CardSkeletons } from "./Loader";
import { listPath } from "../api/tmdb";

const cardWidth = "w-36 shrink-0 snap-start sm:w-44 lg:w-48";

// A horizontal row such as "Trending Movies"
const MediaRow = ({ title, type, category }) => {
  const { data, loading, error } = useFetch(listPath(type, category));
  const rowRef = useRef(null);

  // direction is -1 for left and 1 for right
  const scroll = (direction) => {
    const row = rowRef.current;
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "hidden size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-all hover:border-gold hover:text-gold sm:flex";

  return (
    <Reveal>
      <section className="py-6">
        <div className="mb-2 flex items-center justify-between gap-4">
          <SectionTitle>{title}</SectionTitle>

          <div className="flex items-center gap-2">
            <Link
              to={`/browse/${type}/${category}`}
              className="mr-2 text-sm font-semibold whitespace-nowrap text-gold hover:underline"
            >
              See all
            </Link>
            <button
              type="button"
              aria-label="Scroll left"
              className={arrowClass}
              onClick={() => scroll(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              className={arrowClass}
              onClick={() => scroll(1)}
            >
              ›
            </button>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        <div
          ref={rowRef}
          className="no-scrollbar flex snap-x gap-4 overflow-x-auto py-3"
        >
          {loading && <CardSkeletons className={cardWidth} />}

          {data?.results.map((item) => (
            <div key={item.id} className={cardWidth}>
              <MediaCard item={item} type={type} />
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
};

export default MediaRow;
