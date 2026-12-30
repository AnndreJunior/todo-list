import type { ErrorResponse } from '@todo/schemas';
import type { FastifyError, FastifyInstance } from 'fastify';
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod';

import { AppError } from './app-error.js';

function errorPayload(
  code: ErrorResponse['error']['code'],
  message: string,
  details?: ErrorResponse['error']['details'],
): ErrorResponse {
  return {
    error: {
      code,
      message,
      ...(details && details.length > 0 ? { details } : {}),
    },
  };
}

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler<FastifyError>((error, request, reply) => {
    if (hasZodFastifySchemaValidationErrors(error)) {
      const details = error.validation.map((issue) => ({
        path: issue.instancePath
          ? issue.instancePath.replace(/^\//, '').replaceAll('/', '.')
          : 'body',
        message: issue.message ?? 'Valor inválido.',
      }));

      return reply.status(400).send(errorPayload('VALIDATION_ERROR', 'Dados inválidos.', details));
    }

    if (error instanceof AppError) {
      return reply
        .status(error.statusCode)
        .send(errorPayload(error.code, error.message, error.details));
    }

    if (error.statusCode === 400) {
      return reply.status(400).send(errorPayload('VALIDATION_ERROR', 'Dados inválidos.'));
    }

    request.log.error(error);

    return reply.status(500).send(errorPayload('INTERNAL_ERROR', 'Erro interno do servidor.'));
  });

  app.setNotFoundHandler((_request, reply) => {
    return reply.status(404).send(errorPayload('NOT_FOUND', 'Recurso não encontrado.'));
  });
}
