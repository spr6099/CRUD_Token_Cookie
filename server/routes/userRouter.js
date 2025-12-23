import express from "express";
import { myProfile } from "../controller/userController.js";
import { varifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", varifyToken, myProfile);

export default router;
