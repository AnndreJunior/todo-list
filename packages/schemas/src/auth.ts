import { z } from 'zod';

import { isoDateTimeSchema, uuidSchema } from './common.js';

export const MIN_PASSWORD_LENGTH = 8;

export const nameSchema = z.string().trim().min(1, 'Nome é obrigatório.');

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ message: 'E-mail inválido.' }));

export const passwordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres.`);

export const userSchema = z.object({
  id: uuidSchema,
  name: nameSchema,
  email: emailSchema,
  createdAt: isoDateTimeSchema,
});

export const registerInputSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export const loginInputSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Senha é obrigatória.'),
});

export const authResponseSchema = z.object({
  accessToken: z.string().min(1),
});

export const meResponseSchema = z.object({
  user: userSchema,
});

export type User = z.infer<typeof userSchema>;
export type RegisterInput = z.infer<typeof registerInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type MeResponse = z.infer<typeof meResponseSchema>;
