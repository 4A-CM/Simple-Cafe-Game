import { eq } from "drizzle-orm";
import { db } from "../db/connection.js";
import { users } from "../db/schema.js";

export const addUser = async ({ username, password }) => {
  const newUser = await db
    .insert(users)
    .values({
      username,
      password,
    })
    .returning();

  return newUser;
};

export const deleteUser = async (id) => {
  const deletedUser = await db
    .delete(users)
    .where(eq(users.user_id, id))
    .returning();

  return deletedUser;
};

export const updateUser = async (id, username, password, level, xp, money) => {
  const updatedUser = await db
    .update(users)
    .set({
      username,
      password,
      level,
      xp,
      money,
    })
    .where(eq(users.user_id, id))
    .returning();

  return updatedUser;
};
export const getAllUsers = async () => {
  const allUsers = await db.select().from(users);

  return allUsers;
};

export const getUserById = async (id) => {
  const user = await db.select().from(users).where(eq(users.user_id, id));

  return user;
};
function getLevelFromXP(xp) {
  // =========================
  // LEVEL 1 - 10
  // =========================

  const levelThresholds = [
    0, // Level 1
    25, // Level 2
    50, // Level 3
    100, // Level 4
    150, // Level 5
    225, // Level 6
    300, // Level 7
    400, // Level 8
    525, // Level 9
    675, // Level 10
  ];
  let level = 1;
  for (let i = 0; i < levelThresholds.length; i++) {
    if (xp >= levelThresholds[i]) {
      level = i + 1;
    }
  }

  // =========================
  // LEVEL 10 ONWARDS
  // =========================
  if (xp >= 675) {
    let currentLevel = 10;

    let requiredXp = 675;

    let increase = 175;
    while (xp >= requiredXp + increase) {
      requiredXp += increase;
      currentLevel++;
      increase += 25;
    }

    level = currentLevel;
  }
  return level;
}

export const updateUserProgress = async (user_id, moneyEarned, xpEarned) => {
  // =========================
  // GET CURRENT USER
  // =========================
  const [user] = await getUserById(user_id);
  if (!user) {
    throw new Error("User not found");
  }
  // =========================
  // CALCULATE NEW MONEY
  // =========================
  const newMoney = Number(user.money) + Number(moneyEarned);
  // =========================
  // CALCULATE NEW XP
  // =========================
  const newXp = Number(user.xp) + Number(xpEarned);
  // =========================
  // CALCULATE NEW LEVEL
  // =========================
  const newLevel = getLevelFromXP(newXp);
  // =========================
  // UPDATE DATABASE
  // =========================
  const updatedUser = await db
    .update(users)
    .set({
      money: newMoney,
      xp: newXp,
      level: newLevel,
    })
    .where(eq(users.user_id, user_id))
    .returning();
  return updatedUser;
};

export const getUserUpgrades = async (user_id) => {
  const [user] = await getUserById(user_id);
  if (!user) {
    throw new Error("User not found");
  }
  return {
    drinkMachineLevel: user.drink_machine_level,
    ingredientLevel: user.ingredient_level,
    trayCapacity: user.tray_capacity,
  };
};

export const upgradeDrinkMachine = async (user_id, cost) => {
  const [user] = await getUserById(user_id);
  if (!user) {
    throw new Error("User not found");
  }

  if (user.drink_machine_level >= 5) {
    throw new Error("Drink machine is already fully upgraded");
  }

  if (user.money < cost) {
    throw new Error("Not enough money");
  }
  return await db
    .update(users)
    .set({
      money: user.money - cost,
      drink_machine_level: user.drink_machine_level + 1,
    })
    .where(eq(users.user_id, user_id))
    .returning();
};

export const upgradeIngredients = async (user_id, cost) => {
  const [user] = await getUserById(user_id);
  if (!user) {
    throw new Error("User not found");
  }

  if (user.ingredient_level >= 5) {
    throw new Error("Ingredients are already fully upgraded");
  }

  if (user.money < cost) {
    throw new Error("Not enough money");
  }

  return await db
    .update(users)
    .set({
      money: user.money - cost,
      ingredient_level: user.ingredient_level + 1,
    })
    .where(eq(users.user_id, user_id))
    .returning();
};

export const upgradeTray = async (user_id, cost) => {
  const [user] = await getUserById(user_id);
  if (!user) {
    throw new Error("User not found");
  }

  if (user.tray_capacity >= 5) {
    throw new Error("Tray is already fully upgraded");
  }

  if (user.money < cost) {
    throw new Error("Not enough money");
  }

  return await db
    .update(users)
    .set({
      money: user.money - cost,

      tray_capacity: 5,
    })
    .where(eq(users.user_id, user_id))
    .returning();
};
