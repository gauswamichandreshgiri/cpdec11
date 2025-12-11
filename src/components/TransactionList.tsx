import React from "react";
import { useBank } from "../context/BankContext";
import { TransactionType } from "../types";

export default function TransactionList({ accountId }: { accountId?: string | null }) {
  const { getTransactionsByAccount } = useBank();
  if (!accountId) return <div className="small">Select an account to view transactions.</div>;
  const txs = getTransactionsByAccount(accountId);

  if (txs.length === 0) return <div className="small">No transactions yet for this account.</div>;

  return (
    <div className="list">
      {txs.map((t) => (
        <div key={t.id} className="item">
          <div>
            <div style={{ fontWeight: 600 }}>{t.description ?? t.type}</div>
            <div className="small">On {new Date(t.createdAt).toLocaleString()}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className={t.type === TransactionType.Credit ? "transaction-credit" : "transaction-debit"}>
              {t.type === TransactionType.Credit ? "+" : "-"}${t.amount.toFixed(2)}
            </div>
            <div className="small">ID: {t.id.slice(-6)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
