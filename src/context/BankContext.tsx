import React, { createContext, useContext, useEffect, useState } from "react";
import { Customer, Account, Transaction, AccountType, TransactionType } from "../types";
import { loadState, saveState } from "../storage";
import { makeId } from "../utils/id";

type BankContextType = {
  customers: Customer[];
  accounts: Account[];
  transactions: Transaction[];
  addCustomer: (name: string, email?: string) => Customer;
  updateCustomer: (id: string, patch: Partial<Customer>) => void;
  addAccount: (customerId: string, type: AccountType, initialBalance?: number, nickname?: string) => Account;
  addTransaction: (accountId: string, type: TransactionType, amount: number, description?: string) => Transaction;
  getAccountsByCustomer: (customerId: string) => Account[];
  getTransactionsByAccount: (accountId: string) => Transaction[];
};

const BankContext = createContext<BankContextType | undefined>(undefined);

export const BankProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const persisted = loadState();
  const [customers, setCustomers] = useState<Customer[]>(persisted.customers);
  const [accounts, setAccounts] = useState<Account[]>(persisted.accounts);
  const [transactions, setTransactions] = useState<Transaction[]>(persisted.transactions);

  useEffect(() => {
    saveState({ customers, accounts, transactions });
  }, [customers, accounts, transactions]);

  function addCustomer(name: string, email?: string) {
    const c: Customer = { id: makeId("c_"), name, email, createdAt: new Date().toISOString() };
    setCustomers((s) => [c, ...s]);
    return c;
  }

  function updateCustomer(id: string, patch: Partial<Customer>) {
    setCustomers((s) => s.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function addAccount(customerId: string, type: AccountType, initialBalance = 0, nickname?: string) {
    const a: Account = {
      id: makeId("a_"),
      customerId,
      type,
      balance: Number(initialBalance) || 0,
      createdAt: new Date().toISOString(),
      nickname,
    };
    setAccounts((s) => [a, ...s]);
    return a;
  }

  function addTransaction(accountId: string, type: TransactionType, amount: number, description?: string) {
    const amt = Number(amount);
    if (isNaN(amt) || amt <= 0) throw new Error("Amount must be positive");
    const t: Transaction = {
      id: makeId("t_"),
      accountId,
      type,
      amount: amt,
      description,
      createdAt: new Date().toISOString(),
    };
    setTransactions((s) => [t, ...s]);

    // update account balance
    setAccounts((prev) =>
      prev.map((a) => {
        if (a.id !== accountId) return a;
        const newBalance = type === TransactionType.Credit ? a.balance + amt : a.balance - amt;
        return { ...a, balance: newBalance };
      })
    );

    return t;
  }

  function getAccountsByCustomer(customerId: string) {
    return accounts.filter((a) => a.customerId === customerId);
  }

  function getTransactionsByAccount(accountId: string) {
    return transactions.filter((t) => t.accountId === accountId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return (
    <BankContext.Provider
      value={{
        customers,
        accounts,
        transactions,
        addCustomer,
        updateCustomer,
        addAccount,
        addTransaction,
        getAccountsByCustomer,
        getTransactionsByAccount,
      }}
    >
      {children}
    </BankContext.Provider>
  );
};

export function useBank() {
  const ctx = useContext(BankContext);
  if (!ctx) throw new Error("useBank must be used within BankProvider");
  return ctx;
}
