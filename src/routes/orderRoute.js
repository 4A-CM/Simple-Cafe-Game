import { Router} from 'express';

import {
	getCustomerOrder,
	completeOrder,
	getOrderByHistory,
} from '../controllers/orderController.js';

const orderRouter = Router();



orderRouter.get('/customer/:userId', getCustomerOrder);


orderRouter.post('/:orderId/complete', completeOrder);



orderRouter.get('/history/:userId', getOrderByHistory);


export default orderRouter;