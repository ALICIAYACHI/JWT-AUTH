import express from "express";
import { signup, signin } from "../controllers/auth.controller.js";
import { verifySignUp } from "../middleware/index.js";

const router = express.Router();

// POST /api/auth/signup
router.post(
  "/signup",
  [
    verifySignUp.checkDuplicateUsernameOrEmail,
    verifySignUp.checkRolesExisted
  ],
  signup
);

// POST /api/auth/signin
router.post("/signin", signin);

export default router;