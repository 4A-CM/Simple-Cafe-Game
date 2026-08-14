// ✏️ EDIT THIS FILE — add your own table schemas below the example `tasks` table.
// After adding a new table, run `npm run db` to recreate the database.

/**
 * All table schemas live here. Add new tables below and run `npm run db` to apply.
 */

import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// =====================================================
// USERS
// =====================================================

export const users = sqliteTable("users", {
  user_id: integer("user_id").primaryKey({
    autoIncrement: true,
  }),

  username: text("username", {
    length: 100,
  })
    .notNull()
    .unique(),

  password: text("password", {
    length: 255,
  }).notNull(),

  level: integer("level").notNull().default(1),

  xp: integer("xp").notNull().default(0),

  money: real("money").notNull().default(100),

  // =========================
  // UPGRADES
  // =========================

  drink_machine_level: integer("drink_machine_level").notNull().default(0),

  ingredient_level: integer("ingredient_level").notNull().default(0),

  tray_capacity: integer("tray_capacity").notNull().default(3),
});

// =====================================================
// MENU ITEMS
// =====================================================

export const menuItems = sqliteTable("menu_items", {
  item_id: integer("item_id").primaryKey({
    autoIncrement: true,
  }),

  item_name: text("item_name", {
    length: 100,
  }).notNull(),

  category: text("category", {
    length: 50,
  }).notNull(),

  unlock_level: integer("unlock_level").notNull(),

  base_price: real("base_price").notNull(),

  base_xp: integer("base_xp").notNull(),
});

// =====================================================
// USER MENU
// =====================================================

export const userMenu = sqliteTable("user_menu", {
  user_menu_id: integer("user_menu_id").primaryKey({
    autoIncrement: true,
  }),

  user_id: integer("user_id")
    .notNull()
    .references(() => users.user_id),

  item_id: integer("item_id")
    .notNull()
    .references(() => menuItems.item_id),
});

// =====================================================
// ORDERS
// =====================================================

export const orders = sqliteTable("orders", {
  order_id: integer("order_id").primaryKey({
    autoIncrement: true,
  }),

  user_id: integer("user_id")
    .notNull()
    .references(() => users.user_id),

  customer_name: text("customer_name", {
    length: 100,
  }).notNull(),

  total_price: real("total_price"),

  xp_earned: integer("xp_earned"),

  status: text("status", {
    length: 20,
  })
    .notNull()
    .default("pending"),
});

// =====================================================
// ORDER ITEMS
// =====================================================

export const orderItems = sqliteTable("order_items", {
  order_item_id: integer("order_item_id").primaryKey({
    autoIncrement: true,
  }),

  order_id: integer("order_id")
    .notNull()
    .references(() => orders.order_id),

  item_id: integer("item_id")
    .notNull()
    .references(() => menuItems.item_id),

  quantity: integer("quantity").notNull().default(1),
});
