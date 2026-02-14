import { Router } from "express";

import { validate } from "#middlewares/validationMiddleware.js";

import { loginSchema, registerSchema } from "#validations/authValidation.js";
import { getProfile, postLogin, postRegister } from "#controllers/auth.controller.js";
import { auth } from "#middlewares/authMiddleware.js";

const router = Router();

router.post('/login', validate(loginSchema), postLogin);

router.post('/register', validate(registerSchema), postRegister);

router.get('/me', auth, getProfile);

export default router;