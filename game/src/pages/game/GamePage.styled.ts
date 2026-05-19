import styled from "styled-components";

import MemoryCard from "@/components/MemoryCard";
import Button from "@/components/ui/Button";
import Flex from "@/components/ui/Flex";
import Paper from "@/components/ui/Paper";
import Typography from "@/components/ui/Typography";

export const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 5rem;
  margin: auto;
`;

export const StyledHeader = styled(Typography)`
  background-color: var(--button-secondary-background-color);
  color: var(--button-secondary-foreground-color);
  font-size: 1.25rem;
  padding: 0.5rem 1rem;
  border-radius: 1.5rem;
  margin-top: 1rem;
`;

export const StyledPaper = styled(Paper)`
  margin-top: 2rem;
  width: 100%;
  padding: 2.25rem 4.5rem;
`;

export const StyledTitle = styled(Typography)`
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

export const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 1rem;
`;

export const StyledMemoryCard = styled(MemoryCard)<{ isMatching: boolean }>`
  height: 100%;
  opacity: ${({ isMatching }) => (isMatching ? 0 : 1)};
  transition: opacity 0.5s ease;
  pointer-events: ${({ isMatching }) => (isMatching ? "none" : "auto")};
`;

export const StyledStatistics = styled.div`
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
`;

export const ActionsContainer = styled(Flex)`
  margin-top: 2rem;
`;

export const StyledButton = styled(Button)`
  width: 250px;
`;

export const StyledFinishContainer = styled.div`
  width: 65%;
  margin: auto;
`;

export const StyledFinishTitle = styled(Typography)`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

export const StyledFinishMessage = styled(Typography)`
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
`;
