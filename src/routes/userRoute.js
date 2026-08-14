import { Router } from "express";

import {
  createUser,
  loginUser,
  getUsers,
  getUser,
  editUser,
  removeUser,
  getUpgrades,
  buyDrinkMachineUpgrade,
  buyIngredientsUpgrade,
  buyTrayUpgrade,
} from "../controllers/usersController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";

const userRouter = Router();

userRouter.post("/", createUser);

userRouter.post("/login", loginUser);

userRouter.get("/", authenticateToken, getUsers);

userRouter.get("/:id/upgrades", authenticateToken, getUpgrades);

userRouter.put(
  "/:id/upgrades/drink-machine",
  authenticateToken,
  buyDrinkMachineUpgrade,
);

userRouter.put(
  "/:id/upgrades/ingredients",
  authenticateToken,
  buyIngredientsUpgrade,
);

userRouter.put("/:id/upgrades/tray", authenticateToken, buyTrayUpgrade);

userRouter.get("/:id", authenticateToken, getUser);

userRouter.put("/:id", authenticateToken, editUser);

userRouter.delete("/:id", authenticateToken, removeUser);

export default userRouter;
