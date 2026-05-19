import type { JSX, PropsWithChildren } from "react";

import { StyledTypography } from "./Typography.styled";

export const Typography = <
  ComponentType extends keyof JSX.IntrinsicElements = "p",
>({
  children,
  as = "p" as ComponentType,
  weight = "regular",
  ...props
}: PropsWithChildren<{
  as?: ComponentType;
  weight?: "thin" | "regular" | "semibold" | "bold";
}> &
  Omit<JSX.IntrinsicElements[ComponentType], "children">) => (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  <StyledTypography as={as as any} weight={weight} {...(props as any)}>
    {children}
  </StyledTypography>
);
