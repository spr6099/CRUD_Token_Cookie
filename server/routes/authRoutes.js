import express from "express";
import {
  getMe,
  login,
  logout,
  refresh,
  register,
} from "../controller/authController.js";
import { varifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh-token", refresh);
router.get("/me", varifyToken, getMe);
export default router;
