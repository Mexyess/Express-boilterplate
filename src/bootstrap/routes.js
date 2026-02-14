import { Router } from "express";
import { auth } from "#middlewares/authMiddleware.js";

import authRoutes from "#routes/auth.routes.js";

const router = Router();

router.use(authRoutes);

export default router;