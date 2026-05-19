import { Request, Response, NextFunction } from "express";
import { login, verifyToken } from "../../services/authService";

export const loginHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const { username, password } = req.body as {
      username: string;
      password: string;
    };
    const token = login(username, password);
    res.json({ token });
  } catch (error) {
    next(error);
  }
};

export const meHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      res
        .status(401)
        .json({ error: "Missing or invalid Authorization header" });
      return;
    }

    const token = authHeader.split(" ")[1];
    const { username } = verifyToken(token);
    res.json({ username });
  } catch (error) {
    next(error);
  }
};
