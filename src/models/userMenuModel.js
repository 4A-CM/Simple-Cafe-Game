import { eq } from "drizzle-orm";
import { db } from "../db/connection.js";
import { userMenu, menuItems } from "../db/schema.js";

export const unlockItemsByLevel = async (user_id, level) => {
  const items = await db
    .select()
    .from(menuItems)
    .where(eq(menuItems.unlock_level, level));

  if (items.length === 0) {
    return [];
  }

  const existingItems = await db
    .select({
      item_id: userMenu.item_id,
    })
    .from(userMenu)
    .where(eq(userMenu.user_id, user_id));

  const existingItemIds = existingItems.map((item) => item.item_id);

  const unlockedItems = items
    .filter((item) => !existingItemIds.includes(item.item_id))
    .map((item) => ({
      user_id,
      item_id: item.item_id,
    }));

  if (unlockedItems.length === 0) {
    return [];
  }

  return await db.insert(userMenu).values(unlockedItems).returning();
};
