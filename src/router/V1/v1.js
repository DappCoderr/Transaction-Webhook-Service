import express from 'express';
import transactionRoute from './transaction.js';
import webhookRoute from './webhooks.js';

const route = express.Router();

route.use('/transactions', transactionRoute);
route.use('/webhooks', webhookRoute);

export default route;
