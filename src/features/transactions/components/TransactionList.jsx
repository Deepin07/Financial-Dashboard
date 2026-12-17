
import { formatCurrency } from "@/lib/currency";
import { formatDate } from "@/lib/utils";

function TransactionList({ transactions }) {
  return (
    <div className="overflow-x-auto rounded-card bg-surface border border-line-soft">
      <table className="w-full text-left">
        {/* Table headings */}
        <thead className="bg-raised">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-secondary">
              Date
            </th>
            <th className="px-6 py-4 text-sm font-semibold text-secondary">
              Description
            </th>
            <th className="px-6 py-4 text-sm font-semibold text-secondary">
              Category
            </th>
            <th className="px-6 py-4 text-sm font-semibold text-secondary text-right">
              Amount
            </th>
          </tr>
        </thead>

        {/* Transaction data */}
        <tbody className="divide-y divide-line-soft">
          {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="hover:bg-raised transition-colors"
            >
              {/* Date */}
              <td className="px-6 py-4 text-sm text-secondary">
                {formatDate(transaction.date)}
              </td>

              {/* Description */}
              <td className="px-6 py-4 text-sm font-medium text-primary">
                {transaction.description}
              </td>

              {/* Category */}
              <td className="px-6 py-4 text-sm text-secondary">
                {transaction.category}
              </td>

              {/* Amount */}
              <td
                className={`px-6 py-4 text-sm font-semibold text-right tabular-nums ${
                  transaction.type === "income"
                    ? "text-gain"
                    : "text-loss"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </td>
            </tr>
          ))}

          {/* Empty state */}
          {transactions.length === 0 && (
            <tr>
              <td
                colSpan="4"
                className="px-6 py-10 text-center text-sm text-secondary"
              >
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
