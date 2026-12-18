import { z } from "zod";

export const expenseCategories = [
  "Food & Dining",
  "Groceries",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Rent",
  "Healthcare",
  "Education",
  "Travel",
  "Personal Care",
  "Subscriptions",
  "Other",
];

export const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investments",
  "Interest",
  "Gifts",
  "Refunds",
  "Other",
];

export const transactionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("expense"),
    description: z.string().trim().min(1, "Enter a description"),
    amount: z.coerce.number().positive("Amount must be more than 0"),
    category: z.enum(expenseCategories, {
      error: "Choose an expense category",
    }),
    date: z.string().min(1, "Choose a date"),
    merchant: z.string().trim().min(1, "Enter the merchant or payee"),
    paymentMethod: z.string().trim().min(1, "Choose a payment method"),
    account: z.string().trim().min(1, "Choose an account"),
    tags: z.string().trim().optional(),
  }),
  z.object({
    type: z.literal("income"),
    description: z.string().trim().min(1, "Enter a description"),
    amount: z.coerce.number().positive("Amount must be more than 0"),
    category: z.enum(incomeCategories, {
      error: "Choose an income category",
    }),
    date: z.string().min(1, "Choose a date"),
    source: z.string().trim().min(1, "Enter the source or payer"),
    depositAccount: z.string().trim().min(1, "Choose a deposit account"),
    incomeType: z.string().trim().min(1, "Choose an income type"),
  }),
]);