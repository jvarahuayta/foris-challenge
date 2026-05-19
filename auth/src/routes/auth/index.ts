import { Router } from "express";
import { validateRequest } from "../../middleware/validateRequest";
import { loginSchema } from "./validators";
import { loginHandler, meHandler } from "./controller";

const router = Router();

router.post("/login", validateRequest(loginSchema), loginHandler);
router.get("/me", meHandler);

export default router;
