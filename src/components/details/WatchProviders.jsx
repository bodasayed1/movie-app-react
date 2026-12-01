import { imageUrl } from "../../api/tmdb";
import SectionTitle from "../SectionTitle";

// Change this country code to show services of another country (US, GB, SA...)
const COUNTRY = "EG";

const groups = [
  { key: "flatrate", label: "Stream" },
  { key: "rent", label: "Rent" },
  { key: "buy", label: "Buy" },
];

const WatchProviders = ({ providers }) => {
  const country = providers?.results?.[COUNTRY];
  const available = groups.filter((group) => country?.[group.key]);

  if (available.length === 0) return null;

  return (
    <section>
      <SectionTitle>Where to watch</SectionTitle>

      <div className="mt-6 space-y-5">
        {available.map((group) => (
          <div key={group.key}>
            <h3 className="mb-3 text-sm font-semibold text-muted">
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {country[group.key].map((provider) => (
                <li key={provider.provider_id}>
                  <a href={country.link} target="_blank" rel="noreferrer">
                    <img
                      src={imageUrl(provider.logo_path, "w92")}
                      alt={provider.provider_name}
                      title={provider.provider_name}
                      className="size-14 rounded-xl border border-line transition-all hover:scale-110"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted">
        Streaming data provided by JustWatch.
      </p>
    </section>
  );
};

export default WatchProviders;
