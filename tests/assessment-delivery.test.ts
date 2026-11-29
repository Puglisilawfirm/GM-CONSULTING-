import assert from 'node:assert/strict'
import { afterEach, it, mock } from 'node:test'
import { Resend } from 'resend'
import { POST } from '../src/app/api/assessment/route'

const oldKey = process.env.RESEND_API_KEY
afterEach(() => {
  mock.restoreAll()
  if (oldKey === undefined) delete process.env.RESEND_API_KEY
  else process.env.RESEND_API_KEY = oldKey
})
const payload = {
  nome: 'Verifica tecnica', email: 'test@example.invalid', organizzazione: 'Test',
  settore: 'Altro', aree: ['Governance'], urgenza: 'Esplorativa',
  descrizione: 'Scenario sintetico per verifica locale. '.repeat(7),
  consensoGdpr: true, consensoMarketing: false, website: '',
}
const request = (body = payload) => new Request('http://localhost/api/assessment', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
})

it('does not report success when the email provider rejects delivery', async () => {
  process.env.RESEND_API_KEY = 'local-test-only'
  mock.method(Resend.prototype, 'post', async () => ({ data: null, error: { name: 'validation_error', message: 'Rejected' } }))
  const response = await POST(request())
  assert.equal(response.status, 502)
  assert.notEqual((await response.json()).success, true)
})
it('does not report success without a provider receipt', async () => {
  process.env.RESEND_API_KEY = 'local-test-only'
  mock.method(Resend.prototype, 'post', async () => ({ data: null, error: null }))
  assert.equal((await POST(request())).status, 502)
})
it('reports success after the provider accepts the message', async () => {
  process.env.RESEND_API_KEY = 'local-test-only'
  const send = mock.method(Resend.prototype, 'post', async () => ({ data: { id: 'local-receipt' }, error: null }))
  const response = await POST(request())
  assert.equal(response.status, 200)
  assert.equal((await response.json()).success, true)
  assert.equal(send.mock.callCount(), 1)
})
it('rejects invalid input without contacting the provider', async () => {
  const send = mock.method(Resend.prototype, 'post', async () => { throw new Error('Must not send') })
  assert.equal((await POST(request({ ...payload, consensoGdpr: false }))).status, 400)
  assert.equal(send.mock.callCount(), 0)
})
