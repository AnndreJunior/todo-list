import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { EnvValidationError, parseEnv } from '../src/env.js';

const validEnv = {
  DATABASE_URL: 'postgresql://todo:todo@localhost:5432/todo_list',
  JWT_SECRET: 'segredo-com-pelo-menos-32-caracteres-para-teste',
};

describe('env', () => {
  it('aplica defaults quando variáveis opcionais não são informadas', () => {
    const env = parseEnv(validEnv);

    assert.equal(env.NODE_ENV, 'development');
    assert.equal(env.PORT, 3333);
    assert.equal(env.HOST, '0.0.0.0');
    assert.equal(env.CORS_ORIGIN, 'http://localhost:5173');
  });

  it('falha com mensagem clara quando variáveis obrigatórias estão ausentes', () => {
    assert.throws(
      () => parseEnv({}),
      (error: unknown) => {
        assert.ok(error instanceof EnvValidationError);
        assert.match(error.message, /DATABASE_URL/);
        assert.match(error.message, /JWT_SECRET/);
        return true;
      },
    );
  });

  it('rejeita JWT_SECRET curto e URL de banco inválida', () => {
    assert.throws(
      () =>
        parseEnv({
          DATABASE_URL: 'http://localhost:5432/todo_list',
          JWT_SECRET: 'curto',
        }),
      (error: unknown) => {
        assert.ok(error instanceof EnvValidationError);
        assert.match(error.message, /JWT_SECRET/);
        assert.match(error.message, /DATABASE_URL/);
        return true;
      },
    );
  });
});
