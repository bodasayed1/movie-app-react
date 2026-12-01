import { imageUrl } from "../api/tmdb";
import { useFetch } from "../hooks/useFetch";

// The moving posters behind the home page
const PosterWall = () => {
  const movies = useFetch("/trending/movie/week");
  const shows = useFetch("/trending/tv/week");

  const posters = [
    ...(movies.data?.results || []),
    ...(shows.data?.results || []),
  ].filter((item) => item.poster_path);

  if (posters.length === 0) return null;

  const rows = [0, 1, 2, 3];

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="flex h-full -rotate-6 scale-125 flex-col justify-center gap-3">
        {rows.map((row) => {
          // Each row starts from a different poster so the rows look different
          const start = (row * 10) % posters.length;
          const rowPosters = [
            ...posters.slice(start),
            ...posters.slice(0, start),
          ].slice(0, 14);

          return (
            <div
              key={row}
              className={`flex w-max ${
                row % 2 === 0 ? "animate-slide-left" : "animate-slide-right"
              }`}
            >
              {/* The list is written twice so the loop has no empty gap */}
              {[...rowPosters, ...rowPosters].map((item, index) => (
                <img
                  key={index}
                  src={imageUrl(item.poster_path, "w342")}
                  alt=""
                  className="mr-3 aspect-2/3 w-28 shrink-0 rounded-lg bg-line object-cover sm:w-40"
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PosterWall;
