import { useCallback, useState } from "react";

import useServiceCall from "@/hooks/useServiceCall";
import { type Character,rickAndMortyApi } from "@/services/rickAndMoryApi";

export const useRickAndMortyFacade = () => {
  const { call, isLoading, hasError } = useServiceCall(
    rickAndMortyApi.fetchCharacters,
  );

  const [characters, setCharacters] = useState<Character[] | null>(null);

  const loadCharacters = useCallback(
    async (limit: number) => {
      const characters = await call();
      setCharacters(characters.slice(0, limit));
    },
    [call],
  );

  return { characters, hasError, isLoading, loadCharacters };
};
