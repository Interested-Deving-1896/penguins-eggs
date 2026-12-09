import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const statusComponent = new URL('../src/krill/components/information.tsx', import.meta.url)

test('eggs status does not render configured live-user or root passwords', async () => {
  const source = await readFile(statusComponent, 'utf8')

  assert.doesNotMatch(source, /\buser_opt_passwd\b/)
  assert.doesNotMatch(source, /\broot_passwd\b/)
  assert.doesNotMatch(source, /live user\s*\/\s*passwd|root passwd/i)
})
