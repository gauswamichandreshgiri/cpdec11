import React, { useState } from "react";
import { useBank } from "../context/BankContext";
import { TransactionType } from "../types";

export default function TransactionForm({ accountId }: { accountId?: string | null }) {
  const { addTransaction } = useBank();
  const [type, setType] = useState<TransactionType>(TransactionType.Credit);
  const [amount, setAmount] = useState<number | "">("");
  const [description, setDescription] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!accountId) return alert("Select an account");
    if (!amount || Number(amount) <= 0) return alert("Enter a positive amount");
    try {
      addTransaction(accountId, type, Number(amount), description || undefined);
      setAmount("");
      setDescription("");
    } catch (err: any) {
      alert(err.message || "Failed to add transaction");
    }
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <div className="form-row">
        <select value={type} onChange={(e) => setType(e.target.value as TransactionType)}>
          <option value={TransactionType.Credit}>Credit</option>
          <option value={TransactionType.Debit}>Debit</option>
        </select>
        <input type="number" placeholder="Amount" value={amount as any} onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))} />
        <input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit" disabled={!accountId}>Add</button>
      </div>
      {!accountId && <div className="small">Select an account to create transactions.</div>}
    </form>
  );
}
