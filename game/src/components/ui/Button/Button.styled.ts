import styled from "styled-components";

export const StyledButton = styled.button<{
  variant?: "primary" | "secondary" | "danger";
}>`
  background-color: var(
    --button-${({ variant }) => variant || "primary"}-background-color
  );
  border: none;
  border-bottom: 4px solid
    var(--button-${({ variant }) => variant || "primary"}-border-color);
  border-left: 4px solid
    var(--button-${({ variant }) => variant || "primary"}-border-color);
  border-radius: 0.5rem;
  color: var(
    --button-${({ variant }) => variant || "primary"}-foreground-color
  );
  cursor: pointer;
  font-weight: 600;
  font-family: var(--font-family);
  font-size: 1.5rem;
  letter-spacing: 10%;
  padding: 0.5rem;
  width: 100%;
  &:hover:not(:disabled) {
    background-color: var(
      --button-${({ variant }) => variant || "primary"}-hover-background-color
    );
    border-bottom-color: var(
      --button-${({ variant }) => variant || "primary"}-hover-border-color
    );
    border-left-color: var(
      --button-${({ variant }) => variant || "primary"}-hover-border-color
    );
  }
  &:active:not(:disabled) {
    background-color: var(
      --button-${({ variant }) => variant || "primary"}-active-background-color
    );
    border-bottom-color: var(
      --button-${({ variant }) => variant || "primary"}-active-border-color
    );
    border-left-color: var(
      --button-${({ variant }) => variant || "primary"}-active-border-color
    );
    color: var(
      --button-${({ variant }) => variant || "primary"}-active-foreground-color
    );
  }
  &:disabled {
    cursor: auto;
    background-color: #cccccc;
    border-bottom-color: #999999;
    border-left-color: #999999;
    opacity: 0.6;
  }
`;
