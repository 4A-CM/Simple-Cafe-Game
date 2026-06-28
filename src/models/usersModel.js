import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { users } from '../db/schema.js';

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

export const updateUser = async (id, username, password) => {
	const updatedUser = await db
		.update(users)
		.set({
			username,
			password,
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
	const user = await db
		.select()
		.from(users)
		.where(eq(users.user_id, id));

	return user; 
};

export const updateUserProgress = async (
	user_id,
	moneyEarned,
	xpEarned
) => {
	const [user] = await getUserById(user_id);
	if (!user) {
		throw new Error('User not found');
	}

	const newMoney = user.money + moneyEarned;
	const newXp = user.xp + xpEarned;

	const levelThresholds = [
		0,
		25,
		50,
		100,
		150,
		225,
		300,
		400,
		525,
		675,
	];

	let newLevel = 1;

	for (let i = levelThresholds.length - 1; i >= 0; i--) {
		if (newXp >= levelThresholds[i]) {
			newLevel = i + 1;
			break;
		}
	}

	return await db
		.update(users)
		.set({
			money: newMoney,
			xp: newXp,
			level: newLevel,
		})
		.where(eq(users.user_id, user_id))
		.returning();
};