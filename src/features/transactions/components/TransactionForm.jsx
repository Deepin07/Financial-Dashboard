import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  expenseCategories,
  incomeCategories,
  transactionSchema,
} from "../schema";

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-raised px-3.5 text-sm text-primary";

function TransactionForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: "expense",
      description: "",
      amount: "",
      category: "",
      date: "",
      merchant: "",
      paymentMethod: "",
      account: "",
      tags: "",
    },
  });

  const transactionType = watch("type");

  function onSubmit(data) {
    onAdd(data);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-4 rounded-card border border-line-soft bg-surface p-6 sm:grid-cols-2"
    >
      <div className="space y-2">
        <label htmlFor="description" className="text-sm text-secondary">
          Description
        </label>
        <input
          id="description"
          className={inputClass}
          {...register("description")}
        />
        {errors.description && (
          <p className="text-xs text-loss">{errors.description.message}</p>
        )}
      </div>

      <div className="space y-2">
        <label htmlFor="amount" className="text-sm text-secondary">
          Amount
        </label>
        <input
          id="amount"
          className={inputClass}
          {...register("amount")}
        />
        {errors.amount && (
          <p className="text-xs text-loss">{errors.amount.message}</p>
        )}
      </div>

      <div className="space y-2">
        <label htmlFor="type" className="text-sm text-secondary">
          Transaction Type
        </label>
        <select id="type" className={inputClass} {...register("type")}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div className="space y-2">
        <label htmlFor="date" className="text-sm text-secondary">
          Date
        </label>
        <input
          id="date"
          type="date"
          className={inputClass}
          {...register("date")}
        />
      </div>

      <div className="space y-2">
        <label htmlFor="category" className="text-sm text-secondary">
          Category
        </label>
        <select id="category" className={inputClass} {...register("category")}>
          <option value="">Choose a category</option>
          {(transactionType === "expense"
            ? expenseCategories
            : incomeCategories
          ).map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {transactionType === "expense" && (
        <>
          <div className="space y-2">
            <label htmlFor="merchant" className="text-sm text-secondary">
              Merchant
            </label>
            <input
              id="merchant"
              placeholder="Merchant or payee"
              className={inputClass}
              {...register("merchant")}
            />
          </div>

          <div className="space y-2">
            <label htmlFor="paymentMethod" className="text-sm text-secondary">
              Payment Method
            </label>
            <select
              id="paymentMethod"
              className={inputClass}
              {...register("paymentMethod")}
            >
              <option value="">Payment method</option>
              <option value="Cash">Cash</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="UPI">UPI</option>
            </select>
          </div>

          <div className="space y-2">
            <label htmlFor="account" className="text-sm text-secondary">
              Account
            </label>
            <input
              id="account"
              placeholder="Account"
              className={inputClass}
              {...register("account")}
            />
          </div>

          <div className="space y-2">
            <label htmlFor="tags" className="text-sm text-secondary">
              Tags
            </label>
            <input
              id="tags"
              placeholder="Tags, separated by commas"
              className={inputClass}
              {...register("tags")}
            />
          </div>
        </>
      )}

      {transactionType === "income" && (
        <>
          <div className="space y-2">
            <label htmlFor="source" className="text-sm text-secondary">
              Source
            </label>
            <input
              id="source"
              placeholder="Source or payer"
              className={inputClass}
              {...register("source")}
            />
          </div>

          <div className="space y-2">
            <label htmlFor="depositAccount" className="text-sm text-secondary">
              Deposit Account
            </label>
            <input
              id="depositAccount"
              placeholder="Deposit account"
              className={inputClass}
              {...register("depositAccount")}
            />
          </div>

          <div className="space y-2">
            <label htmlFor="incomeType" className="text-sm text-secondary">
              Income Type
            </label>
            <select
              id="incomeType"
              className={inputClass}
              {...register("incomeType")}
            >
              <option value="">Income type</option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Bonus">Bonus</option>
              <option value="Business">Business</option>
              <option value="Investment">Investment</option>
              <option value="Gift">Gift</option>
              <option value="Refund">Refund</option>
            </select>
          </div>
        </>
      )}

      <button
        type="submit"
        className="h-11 cursor-pointer rounded-full bg-white px-5 text-sm font-semibold text-ink sm:col-span-2"
      >
        Add transaction
      </button>
    </form>
  );
}

export default TransactionForm;
