import express from "express";
import { getAllUsers, updateStatus } from "../controller/adminController.js";
import { isAdmin, varifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/users", varifyToken, isAdmin, getAllUsers);
router.patch("/approve/:id", varifyToken, isAdmin, updateStatus);
export default router;
