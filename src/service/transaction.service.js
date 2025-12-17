import { update, findByTransactionId } from '../repository/transaction.repository.js';

export const processTransactionService = async (transactionId) => {
  try {
    setTimeout(async () => {
      try {
        await update(transactionId);
        console.log(`Transaction ${transactionId} processed`);
      } catch (error) {
        console.error('Background transaction processing error:', err);
      }
    }, 30000);
  } catch (error) {
    console.log('process transaction service error: ', error);
    throw error;
  }
};

export const getTransactionService = async (id) => {
  try {
    return await findByTransactionId(id);
  } catch (error) {
    console.log('get transaction service error: ', error);
    throw error;
  }
};
