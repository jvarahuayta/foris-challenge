const API_BASE_URL = "https://rickandmortyapi.com/api";

export type Character = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
};

export const rickAndMortyApi = {
  fetchCharacters: async (): Promise<Character[]> => {
    const response = await fetch(`${API_BASE_URL}/character`);
    if (!response.ok) {
      throw new Error("Failed to fetch characters");
    }
    const data = (await response.json()) as { results: Character[] };
    return data.results;
  },
};
