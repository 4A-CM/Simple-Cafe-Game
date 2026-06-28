// ✏️ EDIT THIS FILE — add your own table schemas below the example `tasks` table.
// After adding a new table, run `npm run db` to recreate the database.

/**
 * All table schemas live here. Add new tables below and run `npm run db` to apply.
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

/** Tasks table. */
export const tasks = sqliteTable('tasks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  completed: integer('completed', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
});

/** Users table. */
export const users = sqliteTable('users', {
	user_id: integer('user_id').primaryKey({ autoIncrement: true }),
	username: text('username', { length: 100 }).notNull().unique(),
	password: text('password', { length: 255 }).notNull(),
	level: integer('level').notNull().default(1),
	xp: integer('xp').notNull().default(0),
	money: real('money').notNull().default(100),
});

/** Menu items table. */
export const menuItems = sqliteTable('menu_items', {
	item_id: integer('item_id').primaryKey({ autoIncrement: true }),
	item_name: text('item_name', { length: 100 }).notNull(),
	category: text('category', { length: 50 }).notNull(), // drink | cake
	unlock_level: integer('unlock_level').notNull(),
	base_price: real('base_price').notNull(),
	base_xp: integer('base_xp').notNull(),
});

/** User menu table. */
export const userMenu = sqliteTable('user_menu', {
	user_menu_id: integer('user_menu_id').primaryKey({ autoIncrement: true }),
	user_id: integer('user_id')
		.notNull()
		.references(() => users.user_id),
	item_id: integer('item_id')
		.notNull()
		.references(() => menuItems.item_id),
	
});

/** Orders table. */
export const orders = sqliteTable('orders', {
	order_id: integer('order_id').primaryKey({ autoIncrement: true }),
	user_id: integer('user_id')
		.notNull()
		.references(() => users.user_id),
	item_id: integer('item_id')
		.notNull()
		.references(() => menuItems.item_id),
	customer_name: text('customer_name', { length: 100 }).notNull(),
	quantity: integer('quantity').notNull(),
	total_price: real('total_price'),
	xp_earned: integer('xp_earned'),
	status: text('status', { length: 20 }).notNull().default('pending'),
});

