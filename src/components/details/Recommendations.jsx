import MediaCard from "../MediaCard";
import SectionTitle from "../SectionTitle";

const Recommendations = ({ items, type }) => {
  if (!items?.length) return null;

  return (
    <section>
      <SectionTitle>You may also like</SectionTitle>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {items.slice(0, 12).map((item) => (
          <div key={item.id} className="min-w-0">
            <MediaCard item={item} type={type} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
