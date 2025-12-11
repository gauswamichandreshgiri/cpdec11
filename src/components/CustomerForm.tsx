import React, { useState } from "react";
import { useBank } from "../context/BankContext";

export default function CustomerForm({ onCreated }: { onCreated?: (c: any) => void }) {
  const { addCustomer } = useBank();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return alert("Name required");
    const c = addCustomer(name.trim(), email.trim() || undefined);
    setName("");
    setEmail("");
    onCreated?.(c);
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <div className="form-row">
        <input placeholder="Customer name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">Add</button>
      </div>
    </form>
  );
}
