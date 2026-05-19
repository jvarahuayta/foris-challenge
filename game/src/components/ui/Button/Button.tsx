import { StyledButton } from "./Button.styled";

export const Button = (props: React.ComponentProps<typeof StyledButton>) => (
  <StyledButton {...props} variant={props.variant || "primary"} />
);
