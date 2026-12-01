import { imageUrl } from "../../api/tmdb";
import { formatDate } from "../../utils/format";
import SectionTitle from "../SectionTitle";

const Seasons = ({ seasons }) => {
  if (!seasons?.length) return null;

  return (
    <section>
      <SectionTitle>Seasons</SectionTitle>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {seasons.map((season) => (
          <li
            key={season.id}
            className="flex gap-4 rounded-xl border border-line bg-surface p-3 transition-all hover:border-gold"
          >
            {season.poster_path ? (
              <img
                src={imageUrl(season.poster_path, "w185")}
                alt={season.name}
                loading="lazy"
                className="h-36 w-24 shrink-0 rounded-lg object-cover"
              />
            ) : (
              <div className="h-36 w-24 shrink-0 rounded-lg bg-line" />
            )}
            <div className="min-w-0">
              <h3 className="font-semibold">{season.name}</h3>
              <p className="mt-1 text-xs text-gold">
                {season.episode_count} episodes
                {season.air_date && ` • ${formatDate(season.air_date)}`}
              </p>
              <p className="mt-2 line-clamp-4 text-sm text-muted">
                {season.overview}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Seasons;
