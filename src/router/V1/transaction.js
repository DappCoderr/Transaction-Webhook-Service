import express from 'express';
import { getTransactionController } from '../../controller/transaction.controller.js';

const route = express.Router();

route.get('/:transactionId', getTransactionController);

export default route;
