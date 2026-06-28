import {
	getUserById,
	updateUserProgress,
} from '../models/usersModel.js';

import {
	getLatestPendingOrder,
	createOrder,
	getOrderById,
	getOrderHistory,
	completeOrder as completedOrder,
	getUnlockedItems,
} from '../models/orderModel.js';

import {
	unlockItemsByLevel,
} from '../models/userMenuModel.js';



export const getCustomerOrder = async (req, res) => {
	try {
		const { userId } = req.params;

		const [user] = await getUserById(Number(userId));

		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const existingOrder = await getLatestPendingOrder(Number(userId));

		if (existingOrder.length > 0) {
			return res.status(200).json(existingOrder[0]);
		}

		const menuItems = await getUnlockedItems(Number(userId));


		const randomItem =
			menuItems[Math.floor(Math.random() * menuItems.length)];

		const quantity = Math.floor(Math.random() * 3) + 1;

		const customers = ['Sarah', 'Jasmine', 'Nicole', 'Ally', 'Elise'];

		const customerName =
			customers[Math.floor(Math.random() * customers.length)];

		await createOrder({
			user_id: Number(userId),
			item_id: randomItem.item_id,
			quantity,
			customer_name: customerName,
		});


	const [newOrder] = await getLatestPendingOrder(Number(userId));

return res.status(201).json(newOrder);
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};



export const completeOrder = async (req, res) => {
	try {
		const { orderId } = req.params;
		const { item_name, quantity } = req.body;

		const [order] = await getOrderById(Number(orderId));

		if (!order) {
			return res.status(404).json({ message: 'Order not found' });
		}

		if (order.status === 'completed') {
			return res.status(400).json({ message: 'Order already completed' });
		}

		if (
			order.item_name !== item_name ||
			order.quantity !== Number(quantity)
		) {
			return res.status(400).json({
				message: 'Incorrect order details',
			});
		}

		const moneyReward = order.base_price * order.quantity;
		const xpReward = order.base_xp * order.quantity;

		const [updatedUser] = await updateUserProgress(
				order.user_id,
				moneyReward,
				xpReward
		);

		await unlockItemsByLevel(
				order.user_id,
				updatedUser.level
		);

		await completedOrder(
				Number(orderId),
				moneyReward,
				xpReward
		);

		return res.status(200).json({
			message: 'Order completed successfully',
			moneyEarned: moneyReward,
			xpEarned: xpReward,
		});
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};



export const getOrderByHistory = async (req, res) => {
	try {
		const { userId } = req.params;

		const history = await getOrderHistory(Number(userId));

		return res.status(200).json(history);
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};