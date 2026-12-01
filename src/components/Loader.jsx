// Pulsing boxes shown while the data is loading
export const CardSkeletons = ({ count = 6, className = "" }) => {
  return Array.from({ length: count }, (_, index) => (
    <div key={index} className={className}>
      <div className="aspect-2/3 animate-pulse rounded-xl bg-line" />
      <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-line" />
    </div>
  ));
};

export const Spinner = () => {
  return (
    <div role="status" className="flex justify-center py-20">
      <span className="size-12 animate-spin rounded-full border-4 border-line border-t-gold" />
      <span className="sr-only">Loading</span>
    </div>
  );
};
