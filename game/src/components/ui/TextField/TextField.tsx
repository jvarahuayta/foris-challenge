import { forwardRef, type InputHTMLAttributes,useId, useState } from "react";

import Eye from "@/icons/Eye";
import EyeClosed from "@/icons/EyeClosed";

import {
  ErrorText,
  EyeWrapper,
  Input,
  InputWrapper,
  Label,
  Wrapper,
} from "./TextField.styled";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  error?: string;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, type = "text", error, id: idProp, ...inputProps }, ref) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const [showPassword, setShowPassword] = useState(false);
    const EyeIcon = showPassword ? Eye : EyeClosed;
    return (
      <Wrapper>
        <Label forwardedAs="label" htmlFor={id}>
          {label}
        </Label>
        <InputWrapper>
          <Input
            id={id}
            ref={ref}
            type={showPassword ? "text" : type}
            aria-invalid={error ? true : undefined}
            {...inputProps}
          />
          {type === "password" && (
            <EyeWrapper onClick={() => setShowPassword((prev) => !prev)}>
              <EyeIcon size={40} />
            </EyeWrapper>
          )}
        </InputWrapper>
        {error && <ErrorText forwardedAs="span">{error}</ErrorText>}
      </Wrapper>
    );
  }
);
