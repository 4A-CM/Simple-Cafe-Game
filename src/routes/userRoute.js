import { Router } from 'express';
import {
	createUser,
	getUsers,
	getUser,
	editUser,
	removeUser,
} from '../controllers/usersController.js';

const userRouter = Router();

// Create a new user
userRouter.post('/', createUser);

// Get all users
userRouter.get('/', getUsers);

// Get a user by ID
userRouter.get('/:id', getUser);

// Update a user
userRouter.put('/:id', editUser);

// Delete a user
userRouter.delete('/:id', removeUser);

export default userRouter;