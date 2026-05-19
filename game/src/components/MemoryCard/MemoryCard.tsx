import { memo, useCallback, useEffect, useRef } from "react";

import Typography from "../ui/Typography";
import back from "./back.png";
import {
  FLIP_DURATION_MS,
  StyledBack,
  StyledFlipper,
  StyledFront,
  StyledImage,
  StyledScene,
  StyledSpeciesAndStatus,
} from "./MemoryCard.styled";

export type MemoryCardProps = {
  imageUrl: string;
  name: string;
  species: string;
  status: string;
  isHidden: boolean;
  onShow: () => void;
  className?: string;
};

export const MemoryCard = memo(
  ({
    imageUrl,
    name,
    species,
    status,
    isHidden = false,
    onShow,
    className,
  }: MemoryCardProps) => {
    const isAnimatingRef = useRef(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
      () => () => {
        if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
      },
      [],
    );

    const handleClick = useCallback(() => {
      if (isAnimatingRef.current) return;
      if (!isHidden) return;
      isAnimatingRef.current = true;
      onShow();

      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        isAnimatingRef.current = false;
        timeoutRef.current = null;
      }, FLIP_DURATION_MS);
    }, [isHidden, onShow]);

    return (
      <StyledScene onClick={handleClick} className={className}>
        <StyledFlipper isHidden={isHidden}>
          <StyledFront>
            <StyledImage src={imageUrl} alt={name} />
            <Typography weight="bold">{name}</Typography>
            <StyledSpeciesAndStatus>
              {species} - {status}
            </StyledSpeciesAndStatus>
          </StyledFront>
          <StyledBack>
            <img src={back} alt="Back of card" width="100%" />
          </StyledBack>
        </StyledFlipper>
      </StyledScene>
    );
  },
);
