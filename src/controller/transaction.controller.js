import { StatusCodes } from 'http-status-codes';
import {
  processTransactionService,
  getTransactionService,
} from '../service/transaction.service.js';
import { createTransaction } from '../repository/transaction.repository.js';

export const createTranactionWebHook = async (req, res) => {
  const { transaction_id, source_account, destination_account, amount, currency } = req.body;
  try {
    const txn = await getTransactionService(transaction_id);
    if (!txn) {
      await createTransaction({
        transaction_id,
        source_account,
        destination_account,
        amount,
        currency,
      });
      processTransactionService(transaction_id);

      res.status(StatusCodes.OK).json({
        success: true,
        message: 'Transaction successfully Accepted',
      });
    }
  } catch (err) {
    if (err.code === 11000) {
      return res.status(202).json({ message: 'Transaction successfully Accepted' });
    }
  }
};

export const getTransactionController = async (req, res) => {
  try {
    const id = req.params.transactionId;
    const response = await getTransactionService(id);
    if (!response) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ success: false, message: 'Unable to fetch the transaction details' });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      data: response,
      message: 'Transaction fetched successfully',
    });
  } catch (error) {
    if (err.code === 11000) {
      return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ success: false, message: 'Internal error' });
    }
  }
};
