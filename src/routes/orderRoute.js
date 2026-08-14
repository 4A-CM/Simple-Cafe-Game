import { Router } from "express";

import {
  getCustomerOrder,
  completeOrder,
  getOrderByHistory,
} from "../controllers/orderController.js";
import { authenticateToken } from "../middlewares/authMiddleware.js";

const orderRouter = Router();

orderRouter.get("/customer/:userId", authenticateToken, getCustomerOrder);

orderRouter.post("/:orderId/complete", authenticateToken, completeOrder);

orderRouter.get("/history/:userId", authenticateToken, getOrderByHistory);

export default orderRouter;
