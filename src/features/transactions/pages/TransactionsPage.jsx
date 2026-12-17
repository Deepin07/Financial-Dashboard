import { transactions } from "@/data/mockData";
import TransactionList from "../components/TransactionList";

function TransactionsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary">
        Transactions
      </h1>
      <TransactionList transactions = {transactions} />
    </div>
  )
}

export default TransactionsPage;
