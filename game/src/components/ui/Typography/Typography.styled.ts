import styled from "styled-components";

export const StyledTypography = styled.p<{
  weight: "thin" | "regular" | "semibold" | "bold";
}>`
  font-family: var(--font-family);
  font-weight: ${({ weight }) => {
    switch (weight) {
      case "thin":
        return 100;
      case "regular":
        return 400;
      case "semibold":
        return 600;
      case "bold":
        return 700;
      default:
        return 400;
    }
  }};
`;
