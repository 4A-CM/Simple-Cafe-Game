import { and, eq, desc } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { orders, menuItems, userMenu } from '../db/schema.js';


export const getLatestPendingOrder = async (user_id) => {
	const order = await db
		.select({
			order_id: orders.order_id,
			customer_name: orders.customer_name,
			item_name: menuItems.item_name,
			quantity: orders.quantity,
			status: orders.status,
		})
		.from(orders)
		.innerJoin(menuItems, eq(orders.item_id, menuItems.item_id))
		.where(
			and(
				eq(orders.user_id, user_id),
				eq(orders.status, 'pending')
			)
		)
		.orderBy(desc(orders.order_id))
		.limit(1);

	return order;
};
export const getPendingOrder = async (user_id) => {
	const pendingOrder = await db
		.select({
			order_id: orders.order_id,
            user_id: orders.user_id,
			customer_name: orders.customer_name,
			item_id: menuItems.item_id,
			item_name: menuItems.item_name,
			category: menuItems.category,
			quantity: orders.quantity,
			base_price: menuItems.base_price,
			base_xp: menuItems.base_xp,
			status: orders.status,
		})
		.from(orders)
		.innerJoin(menuItems, eq(orders.item_id, menuItems.item_id))
		.innerJoin(
			userMenu,
			and(
				eq(userMenu.user_id, orders.user_id),
				eq(userMenu.item_id, orders.item_id)
			)
		)
		.where(
			and(
				eq(orders.user_id, user_id),
				eq(orders.status, 'pending')
			)
		);

	return pendingOrder;
};


export const getUnlockedItems = async (user_id) => {
	return await db
		.select({
			item_id: menuItems.item_id,
			item_name: menuItems.item_name,
			base_price: menuItems.base_price,
			base_xp: menuItems.base_xp,
			
		})
		.from(userMenu)
		.innerJoin(menuItems, eq(userMenu.item_id, menuItems.item_id))
		.where(eq(userMenu.user_id, user_id));
};


export const createOrder = async ({
	user_id,
	item_id,
	customer_name,
	quantity,
}) => {
	const newOrder = await db
		.insert(orders)
		.values({
			user_id,
			item_id,
			customer_name,
			quantity,
			status: 'pending',
		})
		.returning();

	return newOrder[0];
};


export const getOrderById = async (order_id) => {
	const order = await db
		.select({
			order_id: orders.order_id,
			user_id: orders.user_id,
			customer_name: orders.customer_name,
			item_id: menuItems.item_id,
			item_name: menuItems.item_name,
			quantity: orders.quantity,
			base_price: menuItems.base_price,
			base_xp: menuItems.base_xp,
			status: orders.status,
		})
		.from(orders)
		.innerJoin(menuItems, eq(orders.item_id, menuItems.item_id))
		.innerJoin(
			userMenu,
			and(
				eq(userMenu.user_id, orders.user_id),
				eq(userMenu.item_id, orders.item_id)
			)
		)
		.where(eq(orders.order_id, order_id));

	return order;
};


export const completeOrder = async (
	order_id,
	total_price,
	xp_earned
) => {
	const completedOrder = await db
		.update(orders)
		.set({
			total_price,
			xp_earned,
			status: 'completed',
		})
		.where(eq(orders.order_id, order_id))
		.returning();

	return completedOrder[0];
};


export const getOrderHistory = async (user_id) => {
	return await db
		.select()
		.from(orders)
		.where(
			and(
				eq(orders.user_id, user_id),
				eq(orders.status, 'completed')
			)
		);
};