import styled from "styled-components";

import Card from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography/Typography";

export const LoginPageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

export const StyledCard = styled(Card)`
  background-color: #fffac2;
  width: 600px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem 5rem 4rem;
`;

export const LogoWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const StyledForgotPassword = styled(Typography)`
  text-align: center;
  font-size: 1.5rem;
`;

export const StyledErrorMessage = styled(Typography)`
  color: #c0392b;
  text-align: center;
  font-size: 1.25rem;
`;
