import { useCallback, useEffect, useReducer } from "react";

import type { Character } from "@/services/rickAndMoryApi";

type Phase = "idle" | "revealing" | "playing" | "finished";

interface State {
  phase: Phase;
  cards: Character[];
  visible: Character[];
  matched: number[];
  turns: number;
}

type Action =
  | { type: "SETUP"; characters: Character[] }
  | { type: "START" }
  | { type: "REVEAL_COMPLETE" }
  | { type: "FLIP_CARD"; card: Character }
  | { type: "EVALUATE_PAIR" };

const REVEAL_DURATION_MS = 3000;
const EVALUATE_DELAY_MS = 1000;

const initialState: State = {
  phase: "idle",
  cards: [],
  visible: [],
  matched: [],
  turns: 0,
};

const shuffle = <T>(array: T[]): T[] => {
  const next = [...array];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
};

const duplicateCharacters = (characters: Character[]): Character[] =>
  characters.flatMap((character) => [
    character,
    { ...character, id: character.id + 1_000_000 },
  ]);

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SETUP":
      return {
        phase: "idle",
        cards: duplicateCharacters(action.characters),
        visible: [],
        matched: [],
        turns: 0,
      };

    case "START":
      if (state.phase !== "idle") return state;
      return { ...state, phase: "revealing", cards: shuffle(state.cards) };

    case "REVEAL_COMPLETE":
      if (state.phase !== "revealing") return state;
      return { ...state, phase: "playing" };

    case "FLIP_CARD": {
      if (state.phase !== "playing") return state;
      if (state.visible.length >= 2) return state;
      if (state.visible.some((card) => card.id === action.card.id))
        return state;
      if (state.matched.includes(action.card.id)) return state;
      return { ...state, visible: [...state.visible, action.card] };
    }

    case "EVALUATE_PAIR": {
      if (state.phase !== "playing" || state.visible.length !== 2) return state;

      const [a, b] = state.visible;
      const isMatch = a.name === b.name;
      const matched = isMatch ? [...state.matched, a.id, b.id] : state.matched;
      const allDone =
        state.cards.length > 0 && matched.length === state.cards.length;

      return {
        ...state,
        visible: [],
        matched,
        turns: state.turns + 1,
        phase: allDone ? "finished" : "playing",
      };
    }

    default:
      return state;
  }
};

export const useGameFacade = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (state.phase !== "revealing") return;
    const id = setTimeout(
      () => dispatch({ type: "REVEAL_COMPLETE" }),
      REVEAL_DURATION_MS,
    );
    return () => clearTimeout(id);
  }, [state.phase]);

  useEffect(() => {
    if (state.phase !== "playing" || state.visible.length !== 2) return;
    const id = setTimeout(
      () => dispatch({ type: "EVALUATE_PAIR" }),
      EVALUATE_DELAY_MS,
    );
    return () => clearTimeout(id);
  }, [state.phase, state.visible.length]);

  const setup = useCallback((characters: Character[]) => {
    dispatch({ type: "SETUP", characters });
  }, []);

  const start = useCallback(() => {
    dispatch({ type: "START" });
  }, []);

  const onShowMemoryCard = useCallback((card: Character) => {
    dispatch({ type: "FLIP_CARD", card });
  }, []);

  const isMatchingCard = useCallback(
    (id: number) => state.matched.includes(id),
    [state.matched],
  );

  const isHiddenMemoryCard = useCallback(
    (id: number) => {
      if (state.phase !== "playing") return false;
      if (state.visible.some((card) => card.id === id)) return false;
      if (state.matched.includes(id)) return false;
      return true;
    },
    [state.phase, state.visible, state.matched],
  );

  return {
    setup,
    start,
    onShowMemoryCard,
    memoryCards: state.cards,
    isHiddenMemoryCard,
    isMatchingCard,
    isGameStarting: state.phase === "revealing",
    isGameStarted: state.phase === "playing" || state.phase === "finished",
    isGameFinished: state.phase === "finished",
    turns: state.turns,
    matches: state.matched.length,
  };
};
