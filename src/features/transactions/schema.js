import { z } from "zod";

export const categories = [
  "Salary",
  "Freelance",
  "Investment",
  "Food",
  "Housing",
  "Utilities",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Other",
];

export const transactionSchema = z.object({
    type: z.enum(["income", "expense"]),
    description: z.string().trim().min(1, "Enter a description"),
    amount: z.number({error: "Enter an amount"}).positive("Amount must me more than 0"),
    category: z.enum
})