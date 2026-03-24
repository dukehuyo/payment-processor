// types.ts
// Types and interfaces for the payment-processor project

// Enum for transaction status
enum TransactionStatus {
  PENDING,
  SUCCESS,
  FAILED,
}

// Type for transaction data
type Transaction = {
  id: string;
  amount: number;
  status: TransactionStatus;
  createdAt: Date;
};

// Type for user data
type User = {
  id: string;
  name: string;
  email: string;
};

// Type for payment method data
type PaymentMethod = {
  type: 'credit-card' | 'paypal' | 'bank-transfer';
  details: {
    [key: string]: string;
  };
};

// Interface for the PaymentProcessor
interface PaymentProcessor {
  processTransaction(data: {
    userId: string;
    amount: number;
    paymentMethod: PaymentMethod;
  }): Promise<Transaction>;
}

// Interface for the PaymentGateway
interface PaymentGateway {
  processPayment(
    userId: string,
    amount: number,
    paymentMethod: PaymentMethod
  ): Promise<Transaction>;
}

// Interface for the Database
interface Database {
  getTransactionData(transactionId: string): Promise<Transaction | null>;
  saveTransaction(transaction: Transaction): Promise<void>;
}

// Interface for the Logger
interface Logger {
  log(message: string): void;
}