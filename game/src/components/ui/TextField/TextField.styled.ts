import styled from "styled-components";

import Typography from "../Typography";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: stretch;
`;

export const Label = styled(Typography)`
  font-size: 1.25rem;
`;

export const Input = styled.input`
  background-color: transparent;
  padding: 1rem;
  font-family: var(--font-family);
  border-radius: 0.5rem;
  width: 100%;
  font-size: 1.25rem;
`;

export const EyeWrapper = styled.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
`;

export const InputWrapper = styled.div`
  position: relative;
`;

export const ErrorText = styled(Typography)`
  color: #d33;
  font-size: 1rem;
`;
