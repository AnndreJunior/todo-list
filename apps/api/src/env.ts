import { resolve } from 'node:path';

import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({
  path: [resolve(import.meta.dirname, '../../../.env'), resolve(process.cwd(), '.env')],
  quiet: true,
});

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'], {
      message: 'NODE_ENV deve ser development, test ou production.',
    })
    .default('development'),
  PORT: z.coerce
    .number({ message: 'PORT deve ser um número.' })
    .int({ message: 'PORT deve ser um número inteiro.' })
    .min(1, { message: 'PORT deve estar entre 1 e 65535.' })
    .max(65535, { message: 'PORT deve estar entre 1 e 65535.' })
    .default(3333),
  HOST: z.string().trim().min(1, { message: 'HOST é obrigatória.' }).default('0.0.0.0'),
  DATABASE_URL: z
    .url({ message: 'DATABASE_URL deve ser uma URL válida.' })
    .refine((value) => value.startsWith('postgresql://') || value.startsWith('postgres://'), {
      message: 'DATABASE_URL deve usar o protocolo postgresql:// ou postgres://.',
    }),
  JWT_SECRET: z.string().min(32, { message: 'JWT_SECRET deve ter no mínimo 32 caracteres.' }),
  CORS_ORIGIN: z
    .string()
    .trim()
    .min(1, { message: 'CORS_ORIGIN é obrigatória.' })
    .default('http://localhost:5173'),
});

export type Env = z.infer<typeof envSchema>;

export class EnvValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EnvValidationError';
  }
}

export function parseEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = envSchema.safeParse(source);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `- ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');

    throw new EnvValidationError(`Variáveis de ambiente inválidas:\n${details}`);
  }

  return parsed.data;
}

let cachedEnv: Env | undefined;

export function getEnv(): Env {
  if (cachedEnv) {
    return cachedEnv;
  }

  try {
    cachedEnv = parseEnv(process.env);
    return cachedEnv;
  } catch (error) {
    if (error instanceof EnvValidationError) {
      console.error(error.message);
      process.exit(1);
    }

    throw error;
  }
}
