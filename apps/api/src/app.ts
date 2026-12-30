import cors from '@fastify/cors';
import Fastify, { type FastifyInstance, type FastifyServerOptions } from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';

import { registerSwagger } from './plugins/swagger.js';
import { healthRoutes } from './routes/health.routes.js';
import { registerErrorHandler } from './shared/error-handler.js';

export interface BuildAppOptions {
  logger?: FastifyServerOptions['logger'];
  corsOrigin?: string;
}

export async function buildApp(options: BuildAppOptions = {}): Promise<FastifyInstance> {
  const app = Fastify({ logger: options.logger ?? true }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(cors, {
    origin: options.corsOrigin ?? 'http://localhost:5173',
  });

  await registerSwagger(app);
  registerErrorHandler(app);
  await app.register(healthRoutes);

  return app;
}
