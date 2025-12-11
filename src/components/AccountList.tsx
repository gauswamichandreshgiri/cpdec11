import React from "react";
import { useBank } from "../context/BankContext";
import { AccountType } from "../types";

export default function AccountList({
  customerId,
  selectedAccountId,
  onSelect,
}: {
  customerId?: string | null;
  selectedAccountId?: string | null;
  onSelect: (id: string) => void;
}) {
  const { getAccountsByCustomer } = useBank();
  if (!customerId) return <div className="small">Select a customer to view accounts.</div>;
  const accounts = getAccountsByCustomer(customerId);

  if (accounts.length === 0) return <div className="small">No accounts for this customer.</div>;

  return (
    <div className="list">
      {accounts.map((a) => (
        <div
          key={a.id}
          className={`item ${a.id === selectedAccountId ? "selected" : ""}`}
          onClick={() => onSelect(a.id)}
          style={{ cursor: "pointer" }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{a.nickname ?? a.type}</div>
            <div className="small">{a.type === AccountType.Savings ? "Savings" : "Current"} • Created {new Date(a.createdAt).toLocaleDateString()}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="account-balance">${a.balance.toFixed(2)}</div>
            <div className="small">ID: {a.id.slice(-6)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
