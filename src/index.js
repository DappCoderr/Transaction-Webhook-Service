import express from 'express';
import { StatusCodes } from 'http-status-codes';

import apiRoute from './router/apiRouter.js';
import { PORT } from './config/config.js';
import { connectDB } from './config/dbConfig.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', apiRoute);

app.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    status: 'HEALTHY',
    message: 'Transaction Webhook Service App Health Check',
    currentTime: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
  connectDB();
});
