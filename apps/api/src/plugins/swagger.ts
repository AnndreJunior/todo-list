import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import type { FastifyInstance } from 'fastify';
import { createJsonSchemaTransform } from 'fastify-type-provider-zod';

const docsSkipList = [
  '/docs',
  '/docs/*',
  '/docs/json',
  '/docs/yaml',
  '/docs/static/*',
  '/docs/initOAuth',
  '/docs/uiConfig',
];

export async function registerSwagger(app: FastifyInstance): Promise<void> {
  await app.register(swagger, {
    openapi: {
      openapi: '3.1.0',
      info: {
        title: 'Todo List Pomodoro API',
        description: 'API do Todo List com timer Pomodoro.',
        version: '0.0.0',
      },
      tags: [{ name: 'Health', description: 'Verificação de saúde da API' }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
    },
    transform: createJsonSchemaTransform({ skipList: docsSkipList }),
  });

  await app.register(swaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
    },
  });
}
