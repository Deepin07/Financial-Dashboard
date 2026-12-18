import { transactions as initialTransaction } from "@/data/mockData";
import TransactionList from "../components/TransactionList";
import TransactionForm from "../components/TransactionForm";
import { useState } from "react";

function TransactionsPage() {

  const[transactions, setTransaction] = useState(initialTransaction);

  function handleAdd(data){
    setTransaction((current) => [{id: crypto.randomUUID(), ...data}, ...current])
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary">
        Transactions
      </h1>
      <TransactionForm onAdd={handleAdd} />
      <TransactionList transactions = {transactions} />
    </div>
  )
}

export default TransactionsPage;
