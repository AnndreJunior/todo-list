import { buildApp } from './app.js';
import { closeDatabase } from './db/index.js';
import { getEnv } from './env.js';

const env = getEnv();
const isDev = env.NODE_ENV === 'development';

const app = await buildApp({
  logger: {
    enabled: env.NODE_ENV !== 'test',
    level: isDev ? 'debug' : 'info',
    redact: {
      paths: ['req.headers.authorization', 'req.headers.cookie'],
      remove: true,
    },
    transport: isDev
      ? {
          target: 'pino-pretty',
          options: {
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
  },
  corsOrigin: env.CORS_ORIGIN,
});

async function shutdown(signal: string): Promise<void> {
  app.log.info({ signal }, 'Encerrando a API');
  await app.close();
  await closeDatabase();
  process.exit(0);
}

process.once('SIGINT', () => void shutdown('SIGINT'));
process.once('SIGTERM', () => void shutdown('SIGTERM'));

try {
  await app.listen({ port: env.PORT, host: env.HOST });
} catch (error) {
  app.log.error(error);
  await closeDatabase();
  process.exit(1);
}
