import jwt from "jsonwebtoken";

const VALID_USERNAME = "josafat";
const VALID_PASSWORD = "123456";

const getJwtSecret = (): string => process.env.JWT_SECRET ?? "fallback_secret";

export const login = (username: string, password: string): string => {
  if (username !== VALID_USERNAME || password !== VALID_PASSWORD) {
    throw new Error("Invalid credentials");
  }

  return jwt.sign({ username }, getJwtSecret());
};

export interface TokenPayload {
  username: string;
}

export const verifyToken = (token: string): TokenPayload => {
  const { username } = jwt.verify(token, getJwtSecret()) as {
    username: string;
  };
  return { username };
};
