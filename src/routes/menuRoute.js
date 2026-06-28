import { Router } from 'express';
import {
	getMenu,
	getUnlockedMenu,
} from '../controllers/menuController.js';

const menuRouter = Router();


menuRouter.get('/', getMenu);


menuRouter.get('/unlocked/:userId', getUnlockedMenu);

export default menuRouter;