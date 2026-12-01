import { formatDate, formatMoney } from "../../utils/format";
import SectionTitle from "../SectionTitle";

// Turns a list such as [{ name: "A" }, { name: "B" }] into "A, B"
const names = (list) => list?.map((entry) => entry.name).join(", ");

const Facts = ({ item, type }) => {
  const crew = item.credits?.crew || [];

  const directors = crew.filter((person) => person.job === "Director");
  const writers = crew.filter((person) => person.department === "Writing");
  // The same writer can be listed twice, so Set removes the repeats
  const writerNames = [...new Set(writers.map((person) => person.name))];

  const movieFacts = [
    ["Director", names(directors)],
    ["Release date", formatDate(item.release_date)],
    ["Budget", formatMoney(item.budget)],
    ["Revenue", formatMoney(item.revenue)],
  ];

  const tvFacts = [
    ["Created by", names(item.created_by)],
    ["First aired", formatDate(item.first_air_date)],
    ["Last aired", formatDate(item.last_air_date)],
    ["Seasons", item.number_of_seasons],
    ["Episodes", item.number_of_episodes],
    ["Networks", names(item.networks)],
  ];

  const facts = [
    ...(type === "movie" ? movieFacts : tvFacts),
    ["Writers", writerNames.slice(0, 5).join(", ")],
    ["Status", item.status],
    ["Languages", item.spoken_languages?.map((l) => l.english_name).join(", ")],
    ["Countries", names(item.production_countries)],
    ["Production", names(item.production_companies)],
  ].filter(([, value]) => value);

  return (
    <section>
      <SectionTitle>Details</SectionTitle>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-line bg-surface p-4 transition-all hover:border-gold"
          >
            <dt className="text-xs font-semibold tracking-wider text-gold uppercase">
              {label}
            </dt>
            <dd className="mt-2 text-sm break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Facts;
