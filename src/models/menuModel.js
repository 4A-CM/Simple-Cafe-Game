import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { menuItems, userMenu } from '../db/schema.js';


export const getAllMenuItems = async () => {
	const menu = await db.select().from(menuItems);

	return menu;
};
export const getMenuByLevel = async (level) => {
	return await db
		.select()
		.from(menuItems)
		.where(eq(menuItems.unlock_level, level));
};

export const getUnlockedMenuItems = async (user_id) => {
	const unlockedMenu = await db
		.select({
			item_id: menuItems.item_id,
			item_name: menuItems.item_name,
			category: menuItems.category,
			base_price: menuItems.base_price,
			base_xp: menuItems.base_xp,
		
		})
		.from(userMenu)
		.innerJoin(menuItems, eq(userMenu.item_id, menuItems.item_id))
		.where(eq(userMenu.user_id, user_id));
        
        return unlockedMenu.map((item) => ({
            item_id: item.item_id,
            item_name: item.item_name,
            category: item.category,
            
        }));

	
};