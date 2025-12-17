import Transaction from '../schema/transactionSchema.js';

export const createTransaction = async (data) => {
  return await Transaction.create(data);
};

export const findByTransactionId = async (transactionId) => {
  return Transaction.findOne({ transaction_id: transactionId });
};

export const update = async (transactionId) => {
  return Transaction.findOneAndUpdate(
    { transaction_id: transactionId },
    {
      status: 'PROCESSED',
      processed_at: new Date(),
    },
    { new: true }
  );
};
