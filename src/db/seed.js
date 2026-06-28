// ✏️ EDIT THIS FILE — add seed data for your own tables below the example tasks.

/**
 * Seed data and database reset script. Run with: npm run db
 *
 * To add your own seed data:
 *   1. Import your table schema from './schema.js'
 *   2. Add a sample data array
 *   3. Insert it inside the seed() function with db.insert()
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import 'dotenv/config';

// Import your table schemas here
import { tasks, users, userMenu, orders, menuItems } from './schema.js';

// --- Seed data ---

/** Sample tasks inserted when the database is reset. */
const sampleTasks = [
  { title: 'Buy groceries', completed: false },
  { title: 'Read a book', completed: true },
  { title: 'Go for a walk', completed: false },
];
const sampleMenuItems = [
	{
		item_name: 'Americano',
		category: 'Drink',
		unlock_level: 1,
		base_price: 3,
		base_xp: 5,
	},
	{
		item_name: 'Sandwich',
		category: 'Food',
		unlock_level: 1,
		base_price: 2,
		base_xp: 5,
	},
	{
		item_name: 'Latte',
		category: 'Drink',
		unlock_level: 2,
		base_price: 4,
		base_xp: 6,
	},
	{
		item_name: 'Croissant',
		category: 'Food',
		unlock_level: 2,
		base_price: 3,
		base_xp: 6,
	},
	{
		item_name: 'Espresso',
		category: 'Drink',
		unlock_level: 3,
		base_price: 4,
		base_xp: 7,
	},
	{
		item_name: 'Chocolate Muffin',
		category: 'Food',
		unlock_level: 3,
		base_price: 4,
		base_xp: 7,
	},
	{
		item_name: 'Iced Americano',
		category: 'Drink',
		unlock_level: 4,
		base_price: 5,
		base_xp: 8,
	},
	{
		item_name: 'Brownie',
		category: 'Food',
		unlock_level: 4,
		base_price: 5,
		base_xp: 8,
	},
	{
		item_name: 'Mocha',
		category: 'Drink',
		unlock_level: 5,
		base_price: 5,
		base_xp: 9,
	},
	{
		item_name: 'Red Velvet Cake',
		category: 'Food',
		unlock_level: 5,
		base_price: 10,
		base_xp: 9,
	},
	{
		item_name: 'Cappuccino',
		category: 'Drink',
		unlock_level: 6,
		base_price: 5,
		base_xp: 10,
	},
	{
		item_name: 'Lemon Tart',
		category: 'Food',
		unlock_level: 6,
		base_price: 10,
		base_xp: 10,
	},
	{
		item_name: 'Matcha Latte',
		category: 'Drink',
		unlock_level: 7,
		base_price: 8,
		base_xp: 20,
	},
	{
		item_name: 'Tiramisu',
		category: 'Food',
		unlock_level: 7,
		base_price: 12,
		base_xp: 20,
	},
	{
		item_name: 'Caramel Macchiato',
		category: 'Drink',
		unlock_level: 8,
		base_price: 8,
		base_xp: 25,
	},
	{
		item_name: 'Macarons',
		category: 'Food',
		unlock_level: 8,
		base_price: 12,
		base_xp: 25,
	},
	{
		item_name: 'Affogato',
		category: 'Drink',
		unlock_level: 9,
		base_price: 10,
		base_xp: 30,
	},
	{
		item_name: 'Cheesecake',
		category: 'Food',
		unlock_level: 9,
		base_price: 13,
		base_xp: 30,
	},
	{
		item_name: 'Milkshake',
		category: 'Drink',
		unlock_level: 10,
		base_price: 12,
		base_xp: 40,
	},
	{
		item_name: 'Strawberry Shortcake',
		category: 'Food',
		unlock_level: 10,
		base_price: 15,
		base_xp: 40,
	},
];
// --- Seed function ---

/** Insert seed data into the database. */
export const seed = async (db) => {
  await db.insert(tasks).values(sampleTasks);
  console.log(`  Inserted ${sampleTasks.length} tasks`);
  await db.insert(menuItems).values(sampleMenuItems);
  console.log(`Inserted ${sampleMenuItems.length} menu items`);
};

// --- Database reset (no need to modify below) ---

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

const dbUrl = process.env.DATABASE_URL || 'file:local.db';
const dbPath = dbUrl.replace('file:', '');
const absoluteDbPath = path.resolve(projectRoot, dbPath);

const resetDatabase = async () => {
  try {
    // Step 1 — Delete the old database file
    if (fs.existsSync(absoluteDbPath)) {
      fs.unlinkSync(absoluteDbPath);
      console.log(`Deleted old database: ${dbPath}`);
    }

    // Step 2 — Recreate tables from schema.js
    console.log('Creating tables from schema...');
    execSync('npx drizzle-kit push', {
      cwd: projectRoot,
      stdio: 'inherit',
    });

    // Step 3 — Insert seed data
    console.log('Seeding database...');
    const { db } = await import('./connection.js');
    await seed(db);

    console.log('Done! Database is ready.');
  } catch (error) {
    console.error('Failed to reset database:', error.message);
    process.exit(1);
  }
};

resetDatabase();
