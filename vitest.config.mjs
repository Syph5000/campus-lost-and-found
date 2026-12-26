import { defineConfig } from 'vitest/config'
import { readFileSync } from 'node:fs'
import { parse } from 'dotenv'

const env = parse(readFileSync(new URL('./.env.test', import.meta.url)))
if (env.NODE_ENV !== 'test' || env.DB_NAME !== 'campus_lost_found_test' ||
    !['localhost', '127.0.0.1'].includes(env.DB_HOST) || !env.DB_USER ||
    !/^\d+$/.test(env.DB_PORT) || !('DB_PASSWORD' in env) || (env.SESSION_SECRET || '').length < 32) {
  throw new Error('Check .env.test. Only the local campus_lost_found_test database is permitted.')
}
Object.assign(process.env, env)

export default defineConfig({
  test: {
    include: ['tests/**/*.test.js'],
    env, environment: 'node', globals: true, fileParallelism: false,
    globalSetup: ['./tests/setup/reset-test-db.js']
  }
})
