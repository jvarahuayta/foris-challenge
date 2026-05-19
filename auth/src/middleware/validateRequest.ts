import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validateRequest = (
  schema: z.ZodObject<{ body: z.ZodTypeAny }>,
) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const result = schema.safeParse({ body: req.body });
    if (!result.success) {
      res.status(400).json({ error: result.error.flatten() });
      return;
    }
    next();
  };
};
