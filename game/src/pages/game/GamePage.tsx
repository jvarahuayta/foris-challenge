import { useEffect } from "react";

import Logo from "@/components/Logo";
import Typography from "@/components/ui/Typography";
import { useGameFacade } from "@/facades/useGameFacade";
import { useRickAndMortyFacade } from "@/facades/useRickAndMortyFacade";

import {
  ActionsContainer,
  Container,
  StyledButton,
  StyledFinishContainer,
  StyledFinishMessage,
  StyledFinishTitle,
  StyledGrid,
  StyledHeader,
  StyledMemoryCard,
  StyledPaper,
  StyledStatistics,
  StyledTitle,
} from "./GamePage.styled";

export const GamePage = () => {
  const { characters, hasError, isLoading, loadCharacters } =
    useRickAndMortyFacade();

  const {
    memoryCards,
    setup,
    start,
    isHiddenMemoryCard,
    isMatchingCard,
    onShowMemoryCard,
    isGameFinished,
    isGameStarted,
    isGameStarting,
    matches,
    turns,
  } = useGameFacade();

  useEffect(() => {
    loadCharacters(6);
  }, [loadCharacters]);

  useEffect(() => {
    if (characters?.length) {
      setup(characters);
    }
  }, [characters, setup, start]);

  return (
    <Container>
      <Logo width={520} />
      <StyledHeader weight="semibold">Juego de memoria</StyledHeader>
      <StyledPaper>
        {!isGameStarted && !isGameStarting && (
          <StyledTitle weight="bold">Personajes</StyledTitle>
        )}
        {(isGameStarted || isGameStarting) && !isGameFinished && (
          <StyledStatistics>
            <Typography weight="bold">Aciertos: {matches}</Typography>
            <Typography weight="bold">Turnos: {turns}</Typography>
          </StyledStatistics>
        )}
        {!isGameFinished && (
          <>
            {isLoading && <Typography>Cargando...</Typography>}
            {hasError && (
              <Typography>Error al cargar los personajes</Typography>
            )}
            {memoryCards && (
              <StyledGrid>
                {memoryCards.map((character) => (
                  <StyledMemoryCard
                    key={character.id}
                    name={character.name}
                    imageUrl={character.image}
                    species={character.species}
                    status={character.status}
                    isHidden={isHiddenMemoryCard(character.id)}
                    isMatching={isMatchingCard(character.id)}
                    onShow={() => onShowMemoryCard(character)}
                  />
                ))}
              </StyledGrid>
            )}
          </>
        )}
        {isGameFinished && (
          <StyledFinishContainer>
            <div>
              <StyledFinishTitle weight="bold">
                ¡Felicitaciones!
              </StyledFinishTitle>
              <StyledFinishMessage>
                Terminaste el juego con {turns} turnos
              </StyledFinishMessage>
            </div>
            <ActionsContainer justifyContent="space-between">
              <StyledButton
                onClick={() => {
                  setup(characters!);
                  start();
                }}
              >
                Repetir
              </StyledButton>
              <StyledButton
                variant="secondary"
                onClick={() => setup(characters!)}
              >
                Inicio
              </StyledButton>
            </ActionsContainer>
          </StyledFinishContainer>
        )}
        {!isGameStarted && !isGameStarting && (
          <ActionsContainer justifyContent="center">
            <StyledButton onClick={start}>Jugar</StyledButton>
          </ActionsContainer>
        )}
      </StyledPaper>
    </Container>
  );
};
