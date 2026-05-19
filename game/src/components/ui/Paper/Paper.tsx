import type { PropsWithChildren } from "react";

import { StyledPaper } from "./Paper.styled";

export const Paper = ({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) => (
  <StyledPaper className={className}>{children}</StyledPaper>
);
