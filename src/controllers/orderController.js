import {
  getUserById,
  updateUserProgress,
  getUserUpgrades,
} from "../models/usersModel.js";

import {
  getLatestPendingOrder,
  createOrder,
  getOrderById,
  getOrderHistory,
  completeOrder as completedOrder,
  getUnlockedItems,
} from "../models/orderModel.js";

import { unlockItemsByLevel } from "../models/userMenuModel.js";

export const getCustomerOrder = async (req, res) => {
  try {
    const { userId } = req.params;

    const requestedUserId = Number(userId);

    const authenticatedUserId = Number(req.user.user_id);

    // =========================
    // CHECK USER OWNERSHIP
    // =========================

    if (requestedUserId !== authenticatedUserId) {
      return res.status(403).json({
        message: "You are not authorized to access this user.",
      });
    }

    // =========================
    // CHECK USER EXISTS
    // =========================

    const [user] = await getUserById(requestedUserId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // =========================
    // CHECK EXISTING ORDER
    // =========================

    const existingOrder = await getLatestPendingOrder(requestedUserId);

    if (existingOrder.length > 0) {
      return res.status(200).json(existingOrder[0]);
    }

    // =========================
    // GET UNLOCKED ITEMS
    // =========================

    const menuItems = await getUnlockedItems(requestedUserId);

    if (!menuItems || menuItems.length === 0) {
      return res.status(400).json({
        message: "No unlocked menu items available.",
      });
    }

    const maxQuantity = Number(user.tray_capacity) || 3;

    const orderSize = Math.floor(Math.random() * maxQuantity) + 1;

    // =========================
    // RANDOMLY CHOOSE ITEMS
    // =========================

    const selectedItems = [];

    for (let i = 0; i < orderSize; i++) {
      const randomItem =
        menuItems[Math.floor(Math.random() * menuItems.length)];

      selectedItems.push(randomItem);
    }

    const groupedItems = {};

    selectedItems.forEach(function (item) {
      if (!groupedItems[item.item_id]) {
        groupedItems[item.item_id] = {
          item_id: item.item_id,

          quantity: 0,
        };
      }

      groupedItems[item.item_id].quantity++;
    });

    const orderItems = Object.values(groupedItems);

    // =========================
    // CUSTOMER NAME
    // =========================

    const customers = [
      "Sarah",
      "Jasmine",
      "Nicole",
      "Ally",
      "Elise",
      "Itzel",
      "Riya",
      "Enya",
    ];

    const customerName =
      customers[Math.floor(Math.random() * customers.length)];

    // =========================
    // CREATE ORDER
    // =========================

    await createOrder({
      user_id: requestedUserId,

      customer_name: customerName,

      items: orderItems,
    });

    // =========================
    // GET CREATED ORDER
    // =========================

    const [newOrder] = await getLatestPendingOrder(requestedUserId);

    return res.status(201).json(newOrder);
  } catch (error) {
    console.error("Get customer order error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};

// =====================================================
// COMPLETE ORDER
// =====================================================

export const completeOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const [order] = await getOrderById(Number(orderId));

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // =========================
    // CHECK ORDER OWNERSHIP
    // =========================

    if (Number(order.user_id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to complete this order.",
      });
    }

    // =========================
    // CHECK ORDER STATUS
    // =========================

    if (order.status === "completed") {
      return res.status(400).json({
        message: "Order already completed",
      });
    }
    const submittedItems = Array.isArray(req.body.items) ? req.body.items : [];
    if (submittedItems.length === 0) {
      return res.status(400).json({
        message: "Your tray is empty.",
      });
    }

    // =====================================================
    // CONVERT TRAY INTO COUNTS
    // =====================================================

    const submittedCounts = {};

    submittedItems.forEach(function (itemName) {
      if (typeof itemName !== "string") {
        return;
      }

      if (!submittedCounts[itemName]) {
        submittedCounts[itemName] = 0;
      }

      submittedCounts[itemName]++;
    });

    // =====================================================
    // CONVERT CUSTOMER ORDER INTO COUNTS
    // =====================================================

    const orderCounts = {};

    order.items.forEach(function (item) {
      orderCounts[item.item_name] = Number(item.quantity);
    });

    // =====================================================
    // CHECK SAME NUMBER OF ITEMS
    // =====================================================

    const orderTotalItems = order.items.reduce(
      (total, item) => total + Number(item.quantity),

      0,
    );

    if (submittedItems.length !== orderTotalItems) {
      return res.status(400).json({
        message: "Incorrect order details",
      });
    }

    // =====================================================
    // CHECK EVERY ITEM
    // =====================================================

    const orderItemNames = Object.keys(orderCounts);

    const submittedItemNames = Object.keys(submittedCounts);

    // =========================
    // CHECK ITEM TYPES
    // =========================

    if (orderItemNames.length !== submittedItemNames.length) {
      return res.status(400).json({
        message: "Incorrect order details",
      });
    }

    for (const itemName of orderItemNames) {
      if (submittedCounts[itemName] !== orderCounts[itemName]) {
        return res.status(400).json({
          message: "Incorrect order details",
        });
      }
    }

    // =====================================================
    // CALCULATE BASE ORDER REWARD
    // =====================================================

    let baseMoneyReward = 0;

    let xpReward = 0;

    order.items.forEach(function (item) {
      baseMoneyReward += Number(item.base_price) * Number(item.quantity);

      xpReward += Number(item.base_xp) * Number(item.quantity);
    });

    // =====================================================
    // APPLY CAFE UPGRADES
    // =====================================================

    const upgrades = await getUserUpgrades(order.user_id);

    const drinkMachineBonus = Number(upgrades.drinkMachineLevel);

    const ingredientBonus = Number(upgrades.ingredientLevel);

    // =====================================================
    // DETECT FOOD / DRINK IN ORDER
    // =====================================================

    let hasFood = false;

    let hasDrink = false;

    order.items.forEach(function (item) {
      const category = String(item.category).toLowerCase();

      if (category === "food") {
        hasFood = true;
      }

      if (category === "drink") {
        hasDrink = true;
      }
    });

    // =====================================================
    // CALCULATE UPGRADE BONUS
    // =====================================================

    let upgradeBonus = 0;

    // =========================
    // FOOD BONUS
    // =========================

    if (hasFood) {
      upgradeBonus += ingredientBonus;
    }

    // =========================
    // DRINK BONUS
    // =========================

    if (hasDrink) {
      upgradeBonus += drinkMachineBonus;
    }

    // =====================================================
    // FINAL MONEY REWARD
    // =====================================================

    const moneyReward = baseMoneyReward + upgradeBonus;

    // =====================================================
    // UPDATE USER
    // =====================================================

    const [updatedUser] = await updateUserProgress(
      order.user_id,
      moneyReward,
      xpReward,
    );

    await unlockItemsByLevel(order.user_id, updatedUser.level);
    await completedOrder(Number(orderId), moneyReward, xpReward);

    return res.status(200).json({
      message: "Order completed successfully",

      moneyEarned: moneyReward,

      xpEarned: xpReward,

      upgradeBonus: upgradeBonus,
    });
  } catch (error) {
    console.error("Complete order error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getOrderByHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const requestedUserId = Number(userId);

    // =========================
    // CHECK USER OWNERSHIP
    // =========================

    if (requestedUserId !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to access this order history.",
      });
    }

    const history = await getOrderHistory(requestedUserId);

    return res.status(200).json(history);
  } catch (error) {
    console.error("Get order history error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};
