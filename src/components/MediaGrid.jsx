import MediaCard from "./MediaCard";
import ErrorMessage from "./ErrorMessage";
import { CardSkeletons } from "./Loader";
import { usePagedList } from "../hooks/usePagedList";

// A grid of cards with a "Load more" button
const MediaGrid = ({ type, path }) => {
  const { items, error, loading, hasMore, loadMore } = usePagedList(path);

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item) => (
          <div key={item.id} className="min-w-0 animate-fade-up">
            <MediaCard item={item} type={type} />
          </div>
        ))}
        {loading && <CardSkeletons count={12} />}
      </div>

      {error && <ErrorMessage message={error} />}

      {!loading && !error && items.length === 0 && (
        <p className="py-10 text-center text-muted">Nothing found.</p>
      )}

      {!loading && !error && hasMore && items.length > 0 && (
        <div className="mt-10 text-center">
          <button type="button" className="gold-button" onClick={loadMore}>
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default MediaGrid;
