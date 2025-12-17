import express from 'express';
import v1 from './V1/v1.js';

const route = express.Router();

route.use('/v1', v1);

export default route;
