import { z } from "zod";

const dateOnlySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Due date must use YYYY-MM-DD format.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);

    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Due date must be a valid date.");

export const taskInputSchema = z
  .object({
    title: z.string().trim().min(1, "A title is required.").max(150),
    course: z.string().trim().nullable(),
    description: z.string().trim().nullable(),
    dueDate: dateOnlySchema.nullable(),
    estimatedDuration: z.number().int().positive().nullable(),
    priority: z.enum(["low", "medium", "high"]),
    status: z.enum(["pending", "in progress", "completed"]),
  })
  .strict();

export const taskUpdateSchema = taskInputSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });
