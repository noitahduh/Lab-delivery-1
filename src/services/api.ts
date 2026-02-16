const BASE_URL = "https://api.jikan.moe/v4";

export const searchAnime = async (query: string) => {
  const response = await fetch(
    `${BASE_URL}/anime?q=${query}&limit=10`
  );

  if (!response.ok) {
    throw new Error("Error fetching anime");
  }

  const data = await response.json();
  return data.data;
};

export const getAnimeById = async (id: string) => {
  const response = await fetch(
    `${BASE_URL}/anime/${id}`
  );

  if (!response.ok) {
    throw new Error("Anime not found");
  }

  const data = await response.json();
  return data.data;
};
