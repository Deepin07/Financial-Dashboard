import TransactionList from "../components/TransactionList";
import TransactionForm from "../components/TransactionForm";
import { useTransactions } from "../hooks/useTransactions";

function TransactionsPage() {

  const { transactions, addTransaction, deleteTransaction } = useTransactions();


  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary">
        Transactions
      </h1>
      <TransactionForm onAdd={addTransaction} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
    </div>
  )
}

export default TransactionsPage;
