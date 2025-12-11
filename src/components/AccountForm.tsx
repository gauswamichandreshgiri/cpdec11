import React, { useState } from "react";
import { useBank } from "../context/BankContext";
import { AccountType } from "../types";

export default function AccountForm({ customerId, onCreated }: { customerId?: string | null; onCreated?: (a: any) => void }) {
  const { addAccount } = useBank();
  const [type, setType] = useState<AccountType>(AccountType.Savings);
  const [initial, setInitial] = useState<number>(0);
  const [nickname, setNickname] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!customerId) return alert("Select a customer first");
    const a = addAccount(customerId, type, Number(initial) || 0, nickname || undefined);
    setInitial(0);
    setNickname("");
    onCreated?.(a);
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <div className="form-row">
        <select value={type} onChange={(e) => setType(e.target.value as AccountType)}>
          <option value={AccountType.Savings}>Savings</option>
          <option value={AccountType.Current}>Current</option>
        </select>
        <input type="number" value={initial} onChange={(e) => setInitial(Number(e.target.value))} placeholder="Initial balance" />
        <input value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="Nickname (optional)" />
        <button type="submit" disabled={!customerId}>Add</button>
      </div>
      {!customerId && <div className="small">Select a customer to create an account.</div>}
    </form>
  );
}
