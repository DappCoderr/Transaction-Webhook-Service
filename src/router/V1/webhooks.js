import express from 'express';
import { createTranactionWebHook } from '../../controller/transaction.controller.js';

const route = express.Router();

route.post('/', createTranactionWebHook);

export default route;
