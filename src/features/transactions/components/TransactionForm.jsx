import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Field from "@/components/ui/Field";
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
    setValue,
    control,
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
      source: "",
      depositAccount: "",
      incomeType: "",
    },
  });

  const transactionType = useWatch({ control, name: "type" });
  const categories =
    transactionType === "expense" ? expenseCategories : incomeCategories;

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
      <Field label="Description" htmlFor="description" error={errors.description}>
        <input
          id="description"
          className={inputClass}
          {...register("description")}
        />
      </Field>

      <Field label="Amount" htmlFor="amount" error={errors.amount}>
        <input
          id="amount"
          type="number"
          step="0.01"
          inputMode="decimal"
          className={inputClass}
          {...register("amount")}
        />
      </Field>

      <Field label="Transaction Type" htmlFor="type" error={errors.type}>
        <select
          id="type"
          className={inputClass}
          {...register("type", {
            onChange: () => setValue("category", ""),
          })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </Field>

      <Field label="Date" htmlFor="date" error={errors.date}>
        <input
          id="date"
          type="date"
          className={inputClass}
          {...register("date")}
        />
      </Field>

      <Field label="Category" htmlFor="category" error={errors.category}>
        <select id="category" className={inputClass} {...register("category")}>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>

      {transactionType === "expense" && (
        <>
          <Field label="Merchant" htmlFor="merchant" error={errors.merchant}>
            <input
              id="merchant"
              placeholder="Merchant or payee"
              className={inputClass}
              {...register("merchant")}
            />
          </Field>

          <Field
            label="Payment Method"
            htmlFor="paymentMethod"
            error={errors.paymentMethod}
          >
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
          </Field>

          <Field label="Account" htmlFor="account" error={errors.account}>
            <input
              id="account"
              placeholder="Account"
              className={inputClass}
              {...register("account")}
            />
          </Field>

          <Field label="Tags" htmlFor="tags" error={errors.tags}>
            <input
              id="tags"
              placeholder="Tags, separated by commas"
              className={inputClass}
              {...register("tags")}
            />
          </Field>
        </>
      )}

      {transactionType === "income" && (
        <>
          <Field label="Source" htmlFor="source" error={errors.source}>
            <input
              id="source"
              placeholder="Source or payer"
              className={inputClass}
              {...register("source")}
            />
          </Field>

          <Field
            label="Deposit Account"
            htmlFor="depositAccount"
            error={errors.depositAccount}
          >
            <input
              id="depositAccount"
              placeholder="Deposit account"
              className={inputClass}
              {...register("depositAccount")}
            />
          </Field>

          <Field
            label="Income Type"
            htmlFor="incomeType"
            error={errors.incomeType}
          >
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
          </Field>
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
