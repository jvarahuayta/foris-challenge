import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import Logo from "@/components/Logo";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import { useAuthFacade } from "@/facades/useAuthFacade";
import { AuthError } from "@/services/authApi";

import {
  LoginPageContainer,
  LogoWrapper,
  StyledCard,
  StyledErrorMessage,
  StyledForgotPassword,
} from "./LoginPage.styled";
import { type LoginFormValues, loginSchema } from "./schema";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthFacade();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    mode: "all",
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    await login(values);
    navigate("/game", { replace: true });
  };

  const errorMessage =
    error instanceof AuthError && error.status === 401
      ? "Usuario o contraseña incorrectos"
      : error
        ? "No se pudo iniciar sesión. Intenta nuevamente."
        : null;

  return (
    <LoginPageContainer>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <StyledCard>
          <LogoWrapper>
            <Logo width={330} />
          </LogoWrapper>
          <TextField
            label="Usuario"
            autoComplete="username"
            error={errors.username?.message}
            {...register("username")}
          />
          <TextField
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
          {errorMessage && (
            <StyledErrorMessage weight="semibold">
              {errorMessage}
            </StyledErrorMessage>
          )}
          <Button type="submit" disabled={isLoading || !isValid}>
            {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
          </Button>
          <StyledForgotPassword weight="semibold">
            ¿Olvidaste tu usuario o contraseña?
          </StyledForgotPassword>
        </StyledCard>
      </form>
    </LoginPageContainer>
  );
};
