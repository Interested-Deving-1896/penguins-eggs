import { expect } from 'chai'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const statusComponent = path.resolve(__dirname, '../src/krill/components/information.tsx')

describe('eggs status credential redaction', () => {
  it('does not reference or render configured live-user or root passwords', () => {
    const source = fs.readFileSync(statusComponent, 'utf8')

    expect(source).not.to.match(/\buser_opt_passwd\b/)
    expect(source).not.to.match(/\broot_passwd\b/)
    expect(source).not.to.match(/live user\s*\/\s*passwd|root passwd/i)
  })
})
