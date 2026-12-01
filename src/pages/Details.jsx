import { useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import ErrorMessage from "../components/ErrorMessage";
import { Spinner } from "../components/Loader";
import DetailsHero from "../components/details/DetailsHero";
import Facts from "../components/details/Facts";
import CastList from "../components/details/CastList";
import Seasons from "../components/details/Seasons";
import WatchProviders from "../components/details/WatchProviders";
import Gallery from "../components/details/Gallery";
import Reviews from "../components/details/Reviews";
import Recommendations from "../components/details/Recommendations";

const Details = ({ type }) => {
  const { id } = useParams();

  // append_to_response gets all the extra data in one request
  const path = `/${type}/${id}?append_to_response=videos,credits,images,reviews,recommendations,similar,watch/providers&include_image_language=en,null`;
  const { data, loading, error } = useFetch(path);

  if (loading) return <Spinner />;

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <ErrorMessage message={error} />
      </main>
    );
  }

  // Use similar titles when there are no recommendations
  const related = data.recommendations?.results.length
    ? data.recommendations.results
    : data.similar?.results;

  return (
    // A new key resets popups and "Read more" when another title opens
    <main key={`${type}-${id}`}>
      <DetailsHero item={data} type={type} />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-8">
        <Facts item={data} type={type} />
        <CastList cast={data.credits?.cast} />
        {type === "tv" && <Seasons seasons={data.seasons} />}
        <WatchProviders providers={data["watch/providers"]} />
        <Gallery images={data.images?.backdrops} />
        <Reviews reviews={data.reviews?.results} />
        <Recommendations items={related} type={type} />
      </div>
    </main>
  );
};

export default Details;
