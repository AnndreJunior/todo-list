import { z } from 'zod';

const positiveIntegerSchema = z
  .number()
  .int({ message: 'Deve ser um número inteiro.' })
  .positive({ message: 'Deve ser maior que zero.' });

export const settingsSchema = z.object({
  pomodoroMinutes: positiveIntegerSchema,
  shortBreakMinutes: positiveIntegerSchema,
  longBreakMinutes: positiveIntegerSchema,
  longBreakInterval: positiveIntegerSchema,
  autoStartBreaks: z.boolean(),
  autoStartPomodoros: z.boolean(),
  soundEnabled: z.boolean(),
  notificationsEnabled: z.boolean(),
});

export type Settings = z.infer<typeof settingsSchema>;

export const DEFAULT_SETTINGS: Settings = {
  pomodoroMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  notificationsEnabled: false,
};
