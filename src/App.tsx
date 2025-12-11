import React, { useState } from "react";
import { useBank } from "./context/BankContext";
import CustomerList from "./components/CustomerList";
import CustomerForm from "./components/CustomerForm";
import AccountList from "./components/AccountList";
import AccountForm from "./components/AccountForm";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";
import "./index.css";

export default function App() {
  const { customers } = useBank();
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(customers[0]?.id ?? null);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);

  // keep selection in sync if customers mutate
  React.useEffect(() => {
    if (customers.length === 0) {
      setSelectedCustomerId(null);
      setSelectedAccountId(null);
    } else {
      if (!selectedCustomerId) setSelectedCustomerId(customers[0].id);
      // if selected customer removed, pick first
      const exists = customers.find((c) => c.id === selectedCustomerId);
      if (!exists) setSelectedCustomerId(customers[0].id);
    }
  }, [customers]);

  return (
    <div className="app">
      <div className="column col-1">
        <h2>Customers</h2>
        <CustomerForm onCreated={(c) => setSelectedCustomerId(c.id)} />
        <CustomerList
          selectedId={selectedCustomerId}
          onSelect={(id) => {
            setSelectedCustomerId(id);
            setSelectedAccountId(null);
          }}
        />
      </div>

      <div className="column col-2">
        <h2>Accounts</h2>
        <AccountForm customerId={selectedCustomerId} onCreated={(a) => setSelectedAccountId(a.id)} />
        <AccountList
          customerId={selectedCustomerId}
          selectedAccountId={selectedAccountId}
          onSelect={(id) => setSelectedAccountId(id)}
        />
      </div>

      <div className="column col-3">
        <h2>Transactions</h2>
        <TransactionForm accountId={selectedAccountId} />
        <TransactionList accountId={selectedAccountId} />
      </div>
    </div>
  );
}
