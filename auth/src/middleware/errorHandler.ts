import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err.message === "Invalid credentials") {
    res.status(401).json({ error: err.message });
    return;
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    res.status(401).json({ error: "Invalid or expired token" });
    return;
  }

  res.status(500).json({ error: "Internal server error" });
};
