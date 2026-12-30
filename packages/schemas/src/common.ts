import { z } from 'zod';

export const uuidSchema = z.uuid({ message: 'Identificador inválido.' });

export const isoDateTimeSchema = z.iso.datetime({ message: 'Data inválida.' });

export const idParamsSchema = z.object({
  id: uuidSchema,
});

export const apiErrorCodeSchema = z.enum([
  'VALIDATION_ERROR',
  'UNAUTHORIZED',
  'NOT_FOUND',
  'CONFLICT',
  'INTERNAL_ERROR',
]);

export const errorDetailSchema = z.object({
  path: z.string(),
  message: z.string(),
});

export const errorResponseSchema = z.object({
  error: z.object({
    code: apiErrorCodeSchema,
    message: z.string(),
    details: z.array(errorDetailSchema).optional(),
  }),
});

export type ApiErrorCode = z.infer<typeof apiErrorCodeSchema>;
export type ErrorDetail = z.infer<typeof errorDetailSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
export type IdParams = z.infer<typeof idParamsSchema>;
