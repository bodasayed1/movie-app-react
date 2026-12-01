import { Link } from "react-router";
import { imageUrl } from "../api/tmdb";
import { getDetailsLink, getTitle, getYear } from "../utils/format";

const MediaCard = ({ item, type }) => {
  const title = getTitle(item);

  return (
    <Link to={getDetailsLink(type, item.id)} className="group block">
      <div className="relative aspect-2/3 overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 group-hover:-translate-y-2 group-hover:border-gold group-hover:shadow-xl group-hover:shadow-amber-500/20">
        {item.poster_path ? (
          <img
            src={imageUrl(item.poster_path, "w342")}
            alt={title}
            loading="lazy"
            className="size-full object-cover transition-all duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-4 text-center text-sm text-muted">
            No poster
          </div>
        )}

        <div className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-black/80 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="text-sm font-semibold text-amber-300">
            View details
          </span>
        </div>

        {item.vote_average > 0 && (
          <span className="absolute top-2 left-2 rounded-full bg-black/75 px-2 py-1 text-xs font-semibold text-amber-300">
            ★ {item.vote_average.toFixed(1)}
          </span>
        )}
      </div>

      <h3 className="mt-3 truncate text-sm font-semibold transition-all group-hover:text-gold">
        {title}
      </h3>
      <p className="text-xs text-muted">
        {getYear(item) || "Coming soon"} • {type === "movie" ? "Movie" : "TV"}
      </p>
    </Link>
  );
};

export default MediaCard;
