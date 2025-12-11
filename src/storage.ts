import { Customer, Account, Transaction } from "./types";

const KEY = "banking_app_v1";

type Persist = {
  customers: Customer[];
  accounts: Account[];
  transactions: Transaction[];
};

export function loadState(): Persist {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { customers: [], accounts: [], transactions: [] };
    return JSON.parse(raw);
  } catch {
    return { customers: [], accounts: [], transactions: [] };
  }
}

export function saveState(state: Persist) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}
