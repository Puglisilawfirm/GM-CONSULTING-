import assert from "node:assert/strict"
import { afterEach, describe, it, mock } from "node:test"
import { POST as protocollo } from "../src/app/api/protocollo-23/route"
import { POST as compliance } from "../src/app/api/compliance-suite/route"
const oldKey = process.env.RESEND_API_KEY
afterEach(() => {
  mock.restoreAll()
  if (oldKey === undefined) delete process.env.RESEND_API_KEY
  else process.env.RESEND_API_KEY = oldKey
})
const payload = {
  nome:"Test tecnico locale", email:"test@example.invalid", categoria:"Altro",
  studio:"Prova", professionisti:"1-5", statoAml:"Da valutare",
  ragioneSociale:"Prova", settore:"Altro", dipendenti:"1-9", statoCompliance:"Da valutare",
  consensoGdpr:true, consensoMarketing:false, website:"",
}
for (const [name, post] of [["Protocollo 23", protocollo],["Compliance Suite",compliance]] as const) {
  describe(name + " accepted-submission boundary", () => {
    const request = (body = payload) => new Request("http://localhost/api/test", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body),
    })
    it("does not report success when the provider rejects delivery", async () => {
      process.env.RESEND_API_KEY = "local-test-only"
      mock.method(globalThis,"fetch",async () => new Response(JSON.stringify({name:"validation_error",message:"Rejected"}),{status:422}))
      const response = await post(request())
      assert.equal(response.status,502)
      assert.notEqual((await response.json()).success,true)
    })
    it("does not report success without a provider receipt", async () => {
      process.env.RESEND_API_KEY = "local-test-only"
      mock.method(globalThis,"fetch",async () => new Response("{}",{status:200}))
      assert.equal((await post(request())).status,502)
    })
    it("reports success only after a provider receipt", async () => {
      process.env.RESEND_API_KEY = "local-test-only"
      const send = mock.method(globalThis,"fetch",async () => new Response(JSON.stringify({id:"local-receipt"}),{status:200}))
      const response = await post(request())
      assert.equal(response.status,200)
      assert.equal((await response.json()).success,true)
      assert.equal(send.mock.callCount(),1)
    })
    it("rejects invalid input without sending email", async () => {
      const send = mock.method(globalThis,"fetch",async () => {throw new Error("Must not send")})
      assert.equal((await post(request({...payload,consensoGdpr:false}))).status,400)
      assert.equal(send.mock.callCount(),0)
    })
  })
}
