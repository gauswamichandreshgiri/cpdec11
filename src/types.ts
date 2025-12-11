export type ID = string;

export enum AccountType {
  Savings = "Savings",
  Current = "Current",
}

export type Customer = {
  id: ID;
  name: string;
  email?: string;
  createdAt: string;
};

export type Account = {
  id: ID;
  customerId: ID;
  type: AccountType;
  balance: number;
  createdAt: string;
  nickname?: string;
};

export enum TransactionType {
  Credit = "Credit",
  Debit = "Debit",
}

export type Transaction = {
  id: ID;
  accountId: ID;
  type: TransactionType;
  amount: number;
  description?: string;
  createdAt: string;
};
