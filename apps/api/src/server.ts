import { buildApp } from './app.js';
import { createDb } from './db.js';
import { loadEnv, type Env } from './env.js';

function loadEnvOrExit(): Env {
  try {
    return loadEnv();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

const env = loadEnvOrExit();
const db = createDb(env.DATABASE_URL);
const app = await buildApp({ env, db });
app.addHook('onClose', () => db.$disconnect());

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    void app.close().then(() => process.exit(0));
  });
}

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
