import type { PropsWithChildren } from "react";

import { StyledCard } from "./Card.styled";

export const Card = ({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) => (
  <StyledCard className={className}>{children}</StyledCard>
);
