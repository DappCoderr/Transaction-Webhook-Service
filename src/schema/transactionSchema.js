import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    transaction_id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    source_account: {
      type: String,
      required: true,
      trim: true,
    },
    destination_account: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['PROCESSING', 'PROCESSED', 'FAILED'],
      default: 'PROCESSING',
    },
  },
  { timestamps: true }
);

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
