import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const envFile = resolve(process.cwd(), '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
  resolve: {
    alias: {
      '@core': resolve(import.meta.dirname, 'libs/core/src/index.ts'),
    },
  },
  test: {
    environment: 'node',
  },
});
