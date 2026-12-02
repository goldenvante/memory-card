
const API_URL =
  "https://raw.githubusercontent.com/goldenvante/memory-card/main/characters.json";

export async function getCharacters() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error fetching characters");
  }

  const data = await response.json();

  return data;
}
