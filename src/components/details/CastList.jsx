import { imageUrl } from "../../api/tmdb";
import SectionTitle from "../SectionTitle";

const CastList = ({ cast }) => {
  if (!cast?.length) return null;

  return (
    <section>
      <SectionTitle>Cast</SectionTitle>
      <ul className="mt-6 flex snap-x gap-4 overflow-x-auto pb-4">
        {cast.slice(0, 20).map((actor) => (
          <li
            key={actor.id}
            className="w-32 shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface"
          >
            {actor.profile_path ? (
              <img
                src={imageUrl(actor.profile_path, "w185")}
                alt={actor.name}
                loading="lazy"
                className="aspect-2/3 w-full object-cover"
              />
            ) : (
              <div className="flex aspect-2/3 items-center justify-center bg-line text-3xl">
                👤
              </div>
            )}
            <div className="p-3">
              <p className="text-sm font-semibold">{actor.name}</p>
              <p className="mt-1 text-xs text-muted">{actor.character}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CastList;
