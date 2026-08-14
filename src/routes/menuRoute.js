import { Router } from "express";

import { getMenu, getUnlockedMenu } from "../controllers/menuController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";

const menuRouter = Router();

menuRouter.get("/", getMenu);

menuRouter.get("/unlocked/:userId", authenticateToken, getUnlockedMenu);

export default menuRouter;
