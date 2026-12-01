const API_URL = import.meta.env.VITE_API_URL;
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const tmdbFetch = async (path) => {
  if (!API_URL || !TOKEN) {
    throw new Error("Add VITE_API_URL and VITE_TMDB_TOKEN to your .env file.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Could not load data. Please try again.");
  }

  return response.json();
};

// TMDB only returns the end of an image link, so we add the beginning here
export const imageUrl = (path, size = "w500") => {
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// Builds the API path for a list such as trending, popular or top rated
export const listPath = (type, category) => {
  if (category === "trending") {
    return `/trending/${type}/week`;
  }

  if (category === "upcoming") {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const date = tomorrow.toISOString().slice(0, 10);
    return `/discover/movie?sort_by=popularity.desc&primary_release_date.gte=${date}`;
  }

  return `/${type}/${category}`;
};
