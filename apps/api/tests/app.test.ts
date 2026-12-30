import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

import { buildApp } from '../src/app.js';
import { AppError } from '../src/shared/app-error.js';

describe('API', () => {
  let app: FastifyInstance;

  before(async () => {
    app = await buildApp({ logger: false });

    app.get('/__test/app-error', async () => {
      throw new AppError(409, 'CONFLICT', 'Recurso já existe.');
    });

    app.post(
      '/__test/validation',
      {
        schema: {
          body: z.object({
            title: z.string().min(1, 'Título é obrigatório.'),
          }),
        },
      },
      async () => ({ ok: true }),
    );
  });

  after(async () => {
    await app.close();
  });

  it('GET /health responde status ok', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' });

    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.json(), { status: 'ok' });
  });

  it('Swagger UI fica disponível em /docs com a rota de health', async () => {
    const uiResponse = await app.inject({ method: 'GET', url: '/docs' });
    assert.equal(uiResponse.statusCode, 200);

    const specResponse = await app.inject({ method: 'GET', url: '/docs/json' });
    assert.equal(specResponse.statusCode, 200);

    const spec = specResponse.json() as { paths: Record<string, unknown> };
    assert.ok(spec.paths['/health']);
  });

  it('serializa AppError no formato padronizado', async () => {
    const response = await app.inject({ method: 'GET', url: '/__test/app-error' });

    assert.equal(response.statusCode, 409);
    assert.deepEqual(response.json(), {
      error: {
        code: 'CONFLICT',
        message: 'Recurso já existe.',
      },
    });
  });

  it('serializa erros de validação Zod no formato padronizado', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/__test/validation',
      payload: { title: '' },
    });

    assert.equal(response.statusCode, 400);
    assert.deepEqual(response.json(), {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Dados inválidos.',
        details: [{ path: 'title', message: 'Título é obrigatório.' }],
      },
    });
  });

  it('responde 404 no formato padronizado', async () => {
    const response = await app.inject({ method: 'GET', url: '/nao-existe' });

    assert.equal(response.statusCode, 404);
    assert.deepEqual(response.json(), {
      error: {
        code: 'NOT_FOUND',
        message: 'Recurso não encontrado.',
      },
    });
  });
});
