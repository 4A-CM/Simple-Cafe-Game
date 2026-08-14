import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  addUser,
  deleteUser,
  updateUser,
  getAllUsers,
  getUserById,
  getUserUpgrades,
  upgradeDrinkMachine,
  upgradeIngredients,
  upgradeTray,
} from "../models/usersModel.js";

import { unlockItemsByLevel } from "../models/userMenuModel.js";

// =========================
// CREATE USER
// =========================

export const createUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await addUser({
      username,
      password: hashedPassword,
    });

    if (!newUser || newUser.length === 0) {
      return res.status(400).json({
        message: "Failed to create user",
      });
    }

    const user = newUser[0];

    await unlockItemsByLevel(user.user_id, 1);

    return res.status(201).json({
      message: "User created successfully.",

      user: {
        user_id: user.user_id,

        username: user.username,

        level: user.level,

        xp: user.xp,

        money: user.money,
      },
    });
  } catch (error) {
    if (error.message && error.message.toLowerCase().includes("unique")) {
      return res.status(409).json({
        message: "Username is already taken.",
      });
    }

    return res.status(500).json({
      error: error.message,
    });
  }
};

// =========================
// LOGIN USER
// =========================

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }

    const users = await getAllUsers();

    const user = users.find((user) => user.username === username);

    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        user_id: user.user_id,

        username: user.username,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "2h",
      },
    );

    return res.status(200).json({
      message: "Login successful",

      token,

      user: {
        user_id: user.user_id,

        username: user.username,

        level: user.level,

        xp: user.xp,

        money: user.money,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// =========================
// GET ALL USERS
// =========================

export const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();

    const safeUsers = users.map((user) => ({
      user_id: user.user_id,

      username: user.username,

      level: user.level,

      xp: user.xp,

      money: user.money,

      drink_machine_level: user.drink_machine_level,

      ingredient_level: user.ingredient_level,

      tray_capacity: user.tray_capacity,
    }));

    return res.status(200).json(safeUsers);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// =========================
// GET USER
// =========================

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    // =========================
    // CHECK OWNERSHIP
    // =========================

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to access this user.",
      });
    }

    const [user] = await getUserById(Number(id));

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const safeUser = {
      user_id: user.user_id,

      username: user.username,

      level: user.level,

      xp: user.xp,

      money: user.money,

      drink_machine_level: user.drink_machine_level,

      ingredient_level: user.ingredient_level,

      tray_capacity: user.tray_capacity,
    };

    return res.status(200).json(safeUser);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// =========================
// EDIT USER
// =========================

export const editUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to edit this user.",
      });
    }

    const { username, password, level, xp, money } = req.body;

    const updatedUser = await updateUser(
      Number(id),
      username,
      password,
      level,
      xp,
      money,
    );

    if (!updatedUser || updatedUser.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = updatedUser[0];

    await unlockItemsByLevel(user.user_id, user.level);

    const safeUser = {
      user_id: user.user_id,

      username: user.username,

      level: user.level,

      xp: user.xp,

      money: user.money,

      drink_machine_level: user.drink_machine_level,

      ingredient_level: user.ingredient_level,

      tray_capacity: user.tray_capacity,
    };

    return res.status(200).json(safeUser);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// =========================
// DELETE USER
// =========================

export const removeUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to delete this user.",
      });
    }

    const deletedUser = await deleteUser(Number(id));

    if (!deletedUser || deletedUser.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",

      user: {
        user_id: deletedUser[0].user_id,

        username: deletedUser[0].username,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// =====================================================
// GET USER UPGRADES
// =====================================================

export const getUpgrades = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to access these upgrades.",
      });
    }

    const upgrades = await getUserUpgrades(Number(id));

    return res.status(200).json(upgrades);
  } catch (error) {
    return res.status(404).json({
      error: error.message,
    });
  }
};

// =====================================================
// BUY DRINK MACHINE UPGRADE
// =====================================================

export const buyDrinkMachineUpgrade = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to upgrade this user.",
      });
    }

    const [user] = await getUserById(Number(id));

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const cost = 50 * (user.drink_machine_level + 1);

    const updatedUser = await upgradeDrinkMachine(Number(id), cost);

    return res.status(200).json({
      message: "Drink machine upgraded successfully.",

      cost,

      user: {
        user_id: updatedUser[0].user_id,

        username: updatedUser[0].username,

        level: updatedUser[0].level,

        xp: updatedUser[0].xp,

        money: updatedUser[0].money,

        drink_machine_level: updatedUser[0].drink_machine_level,

        ingredient_level: updatedUser[0].ingredient_level,

        tray_capacity: updatedUser[0].tray_capacity,
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

// =====================================================
// BUY INGREDIENT UPGRADE
// =====================================================

export const buyIngredientsUpgrade = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to upgrade this user.",
      });
    }

    const [user] = await getUserById(Number(id));

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const cost = 50 * (user.ingredient_level + 1);

    const updatedUser = await upgradeIngredients(Number(id), cost);

    return res.status(200).json({
      message: "Ingredients upgraded successfully.",

      cost,

      user: {
        user_id: updatedUser[0].user_id,

        username: updatedUser[0].username,

        level: updatedUser[0].level,

        xp: updatedUser[0].xp,

        money: updatedUser[0].money,

        drink_machine_level: updatedUser[0].drink_machine_level,

        ingredient_level: updatedUser[0].ingredient_level,

        tray_capacity: updatedUser[0].tray_capacity,
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

// =====================================================
// BUY TRAY UPGRADE
// =====================================================

export const buyTrayUpgrade = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) !== Number(req.user.user_id)) {
      return res.status(403).json({
        message: "You are not authorized to upgrade this user.",
      });
    }

    const [user] = await getUserById(Number(id));

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const cost = 150;

    const updatedUser = await upgradeTray(Number(id), cost);

    return res.status(200).json({
      message: "Tray upgraded successfully.",

      cost,

      user: {
        user_id: updatedUser[0].user_id,

        username: updatedUser[0].username,

        level: updatedUser[0].level,

        xp: updatedUser[0].xp,

        money: updatedUser[0].money,

        drink_machine_level: updatedUser[0].drink_machine_level,

        ingredient_level: updatedUser[0].ingredient_level,

        tray_capacity: updatedUser[0].tray_capacity,
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};