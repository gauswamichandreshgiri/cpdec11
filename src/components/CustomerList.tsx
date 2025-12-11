import React from "react";
import { useBank } from "../context/BankContext";

export default function CustomerList({ selectedId, onSelect }: { selectedId?: string | null; onSelect: (id: string) => void }) {
  const { customers } = useBank();

  if (customers.length === 0) return <div className="small">No customers yet.</div>;

  return (
    <div className="list">
      {customers.map((c) => (
        <div
          key={c.id}
          className={`item ${c.id === selectedId ? "selected" : ""}`}
          onClick={() => onSelect(c.id)}
          style={{ cursor: "pointer" }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{c.name}</div>
            <div className="small">{c.email ?? "—"}</div>
            <div className="small">Joined {new Date(c.createdAt).toLocaleString()}</div>
          </div>
          <div className="small">{/* placeholder for avatars or actions */}</div>
        </div>
      ))}
    </div>
  );
}
