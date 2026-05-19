import styled from "styled-components";

import Card from "../ui/Card";
import Typography from "../ui/Typography";

export const FLIP_DURATION_MS = 500;

export const StyledScene = styled.div`
  width: 100%;
  height: 100%;
  perspective: 1000px;
  cursor: pointer;
`;

export const StyledFlipper = styled.div<{ isHidden: boolean }>`
  position: relative;
  width: 100%;
  transition: transform ${FLIP_DURATION_MS}ms ease;
  transform-style: preserve-3d;
  transform: rotateY(${({ isHidden: $isHidden }) => ($isHidden ? 180 : 0)}deg);
  will-change: transform;
  height: 100%;
`;

const Face = styled(Card)`
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
`;

export const StyledFront = styled(Face)`
  position: relative;
  height: 100%;
`;

export const StyledBack = styled(Face)`
  background-color: var(--primary-color);
  position: absolute;
  inset: 0;
  transform: rotateY(180deg);
  align-items: center;
  justify-content: center;
  height: 100%;
`;

export const StyledImage = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
`;

export const StyledSpeciesAndStatus = styled(Typography)`
  font-size: 0.625rem;
`;
