import { z } from 'zod';

import { isoDateTimeSchema, uuidSchema } from './common.js';

const titleSchema = z.string().trim().min(1, 'Título é obrigatório.');

const noteSchema = z.string().nullable();

const nonNegativeIntegerSchema = z
  .number()
  .int({ message: 'Deve ser um número inteiro.' })
  .min(0, { message: 'Deve ser maior ou igual a zero.' });

export const taskSchema = z.object({
  id: uuidSchema,
  title: titleSchema,
  note: noteSchema,
  estimatedPomos: nonNegativeIntegerSchema,
  completedPomos: nonNegativeIntegerSchema,
  isCompleted: z.boolean(),
  position: nonNegativeIntegerSchema,
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});

export const createTaskInputSchema = z.object({
  title: titleSchema,
  note: noteSchema.optional(),
  estimatedPomos: nonNegativeIntegerSchema.default(1),
});

export const updateTaskInputSchema = z.object({
  title: titleSchema,
  note: noteSchema,
  estimatedPomos: nonNegativeIntegerSchema,
  completedPomos: nonNegativeIntegerSchema,
  isCompleted: z.boolean(),
});

export const patchTaskInputSchema = updateTaskInputSchema.partial();

export const importTaskInputSchema = z.object({
  title: titleSchema,
  note: noteSchema.optional(),
  estimatedPomos: nonNegativeIntegerSchema.default(1),
  completedPomos: nonNegativeIntegerSchema.default(0),
  isCompleted: z.boolean().default(false),
});

export const importTasksInputSchema = z.object({
  tasks: z.array(importTaskInputSchema),
});

export const reorderTasksInputSchema = z.object({
  taskIds: z.array(uuidSchema).refine((taskIds) => new Set(taskIds).size === taskIds.length, {
    message: 'A lista não pode conter IDs duplicados.',
  }),
});

export const taskListSchema = z.array(taskSchema);

export type Task = z.infer<typeof taskSchema>;
export type CreateTaskInput = z.infer<typeof createTaskInputSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskInputSchema>;
export type PatchTaskInput = z.infer<typeof patchTaskInputSchema>;
export type ImportTaskInput = z.infer<typeof importTaskInputSchema>;
export type ImportTasksInput = z.infer<typeof importTasksInputSchema>;
export type ReorderTasksInput = z.infer<typeof reorderTasksInputSchema>;
