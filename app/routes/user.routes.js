import express from "express";
import {
  allAccess,
  userBoard,
  adminBoard,
  moderatorBoard
} from "../controllers/user.controller.js";
import { authJwt } from "../middleware/index.js";

const router = express.Router();

// GET /api/test/all - Público
router.get("/all", allAccess);

// GET /api/test/user - Usuario, Moderador, Admin
router.get("/user", [authJwt.verifyToken], userBoard);

// GET /api/test/mod - Solo Moderador
router.get("/mod", [authJwt.verifyToken, authJwt.isModerator], moderatorBoard);

// GET /api/test/admin - Solo Admin
router.get("/admin", [authJwt.verifyToken, authJwt.isAdmin], adminBoard);

export default router;