// Movies use "title" and TV shows use "name"
export const getTitle = (item) => item.title || item.name;

export const getYear = (item) => {
  const date = item.release_date || item.first_air_date;
  return date ? date.slice(0, 4) : "";
};

export const getDetailsLink = (type, id) => {
  return type === "movie" ? `/movies/${id}` : `/tv/${id}`;
};

export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

export const formatMoney = (amount) => {
  if (!amount) return "";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatRuntime = (minutes) => {
  if (!minutes) return "";

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours}h ${rest}m` : `${rest}m`;
};
