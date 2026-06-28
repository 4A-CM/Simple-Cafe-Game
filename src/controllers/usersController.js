import {
	addUser,
	deleteUser,
	updateUser,
	getAllUsers,
	getUserById,
} from '../models/usersModel.js';

import { unlockItemsByLevel } from '../models/userMenuModel.js';

export const createUser = async (req, res) => {
	try {
		const { username, password } = req.body;

		const newUser = await addUser({
			username,
			password,
		});

		if (!newUser || newUser.length === 0) {
			return res.status(400).json({
				message: 'Failed to create user',
			});
		}

		const user = newUser[0];

		
		await unlockItemsByLevel(user.user_id, 1);

		return res.status(201).json({
			message: 'User created successfully.',
			user,
		});

	} catch (error) {
		return res.status(500).json({
			error: error.message,
		});
	}
};

export const getUsers = async (req, res) => {
	try {
		const users = await getAllUsers();

		return res.status(200).json(users);
	} catch (error) {
		return res.status(500).json({
			error: error.message,
		});
	}
};

export const getUser = async (req, res) => {
	try {
		const { id } = req.params;

		const [user] = await getUserById(Number(id));

		if (!user) {
			return res.status(404).json({
				message: 'User not found',
			});
		}

		return res.status(200).json(user);

	} catch (error) {
		return res.status(500).json({
			error: error.message,
		});
	}
};

export const editUser = async (req, res) => {
	try {
		const { id } = req.params;
		const { username, password, level, xp, money } = req.body;

		const updatedUser = await updateUser(
			Number(id),
			username,
			password,
			level,
			xp,
			money
		);

		if (!updatedUser || updatedUser.length === 0) {
			return res.status(404).json({
				message: 'User not found',
			});
		}

		const user = updatedUser[0];

		
		await unlockItemsByLevel(user.user_id, user.level);

		return res.status(200).json(user);

	} catch (error) {
		return res.status(500).json({
			error: error.message,
		});
	}
};

export const removeUser = async (req, res) => {
	try {
		const { id } = req.params;

		const deletedUser = await deleteUser(Number(id));

		if (!deletedUser || deletedUser.length === 0) {
			return res.status(404).json({
				message: 'User not found',
			});
		}

		return res.status(200).json({
			message: 'User deleted successfully',
			user: deletedUser[0],
		});

	} catch (error) {
		return res.status(500).json({
			error: error.message,
		});
	}
};