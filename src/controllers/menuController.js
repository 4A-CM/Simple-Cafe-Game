import {
	getAllMenuItems,
	getUnlockedMenuItems,
	getMenuByLevel,
} from '../models/menuModel.js';

export const getMenu = async (req, res) => {
	try {
		const { level } = req.query;

		const menu = level
			? await getMenuByLevel(Number(level))
			: await getAllMenuItems();

		res.status(200).json(menu);
	} catch (error) {
		res.status(500).json({
			error: error.message,
		});
	}
};

export const getUnlockedMenu = async (req, res) => {
	try {
		const { userId } = req.params;

		const menu = await getUnlockedMenuItems(Number(userId));

		res.status(200).json(menu);
	} catch (error) {
		res.status(500).json({
			error: error.message,
		});
	}
};