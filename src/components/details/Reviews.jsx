import { useState } from "react";
import { formatDate } from "../../utils/format";
import SectionTitle from "../SectionTitle";

const ReviewCard = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.content.length > 350;

  return (
    <li className="rounded-xl border border-line bg-surface p-5">
      <div className="flex flex-wrap justify-between gap-2">
        <h3 className="font-semibold">{review.author}</h3>
        <p className="text-xs text-muted">
          {review.author_details?.rating && (
            <span className="mr-3 font-semibold text-gold">
              ★ {review.author_details.rating}
            </span>
          )}
          {formatDate(review.created_at)}
        </p>
      </div>

      <p
        className={`mt-3 text-sm leading-6 break-words whitespace-pre-line text-muted ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {review.content}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-2 cursor-pointer text-sm font-semibold text-gold"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </li>
  );
};

const Reviews = ({ reviews }) => {
  if (!reviews?.length) return null;

  return (
    <section>
      <SectionTitle>Reviews</SectionTitle>
      <ul className="mt-6 space-y-4">
        {reviews.slice(0, 4).map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
    </section>
  );
};

export default Reviews;
