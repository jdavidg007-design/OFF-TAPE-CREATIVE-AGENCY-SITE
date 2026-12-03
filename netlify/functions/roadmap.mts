// Private API for the Passion to Profit student roadmap portal.
// Two roles: the admin (David) can change everything; a student can only change his own progress.
// Passwords and the signing secret live in Netlify environment variables, never in this file.
import type { Config, Context } from "@netlify/functions"
import { getStore } from "@netlify/blobs"
import { createHmac, timingSafeEqual } from "node:crypto"

type Role = "admin" | "student"
const STUDENTS = ["sebastian-rivera"] as const
const STUDENT_PW_ENV: Record<string, string> = { "sebastian-rivera": "P2P_PW_SEBASTIAN_RIVERA" }
const TOKEN_DAYS = 30

const store = () => getStore({ name: "p2p-roadmaps", consistency: "strong" })
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } })

function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}
function secret() {
  const s = Netlify.env.get("P2P_TOKEN_SECRET")
  if (!s || s.length < 32) throw new Error("P2P_TOKEN_SECRET is not set")
  return s
}
function sign(payload: object) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url")
  const mac = createHmac("sha256", secret()).update(body).digest("base64url")
  return `${body}.${mac}`
}
function verify(token: string | null): { student: string; role: Role } | null {
  if (!token) return null
  const [body, mac] = token.split(".")
  if (!body || !mac) return null
  const expect = createHmac("sha256", secret()).update(body).digest("base64url")
  if (!same(mac, expect)) return null
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString())
    if (typeof p.exp !== "number" || p.exp < Date.now()) return null
    if (!STUDENTS.includes(p.student) || (p.role !== "admin" && p.role !== "student")) return null
    return { student: p.student, role: p.role }
  } catch { return null }
}

const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === "object" && !Array.isArray(v)

// What a student may change. Everything else keeps the stored (admin-controlled) value.
function mergeStudent(stored: Record<string, any>, incoming: Record<string, any>) {
  const out = structuredClone(stored)
  if (isObj(incoming.checks)) out.checks = incoming.checks
  for (const k of ["deals", "content"]) if (Array.isArray(incoming[k])) out[k] = incoming[k]
  for (const k of ["weeks", "followers"]) if (isObj(incoming[k])) out[k] = incoming[k]
  if (typeof incoming.programNotes === "string") out.programNotes = incoming.programNotes
  if (typeof incoming.mission === "string") out.mission = incoming.mission.slice(0, 4000)
  // Assignment notes are his; priority and deadline stay David's.
  out.meta = isObj(out.meta) ? out.meta : {}
  if (isObj(incoming.meta)) for (const [id, m] of Object.entries(incoming.meta)) {
    if (!isObj(m)) continue
    out.meta[id] = { ...(out.meta[id] || {}), notes: typeof m.notes === "string" ? m.notes : (out.meta[id]?.notes || "") }
  }
  // Session notes: only the "Student questions" field is his.
  out.notes = isObj(out.notes) ? out.notes : {}
  if (isObj(incoming.notes)) for (const [n, v] of Object.entries(incoming.notes)) {
    if (!isObj(v) || typeof v.questions !== "string") continue
    out.notes[n] = { ...(out.notes[n] || {}), questions: v.questions }
  }
  return out
}

export default async (req: Request, context: Context) => {
  const url = new URL(req.url)
  const action = url.pathname.split("/").pop()

  if (action === "login" && req.method === "POST") {
    let body: any = {}
    try { body = await req.json() } catch { /* empty */ }
    const student = String(body.student || "")
    const password = String(body.password || "")
    if (!STUDENTS.includes(student as any) || !password) return json({ error: "bad_request" }, 400)
    const adminPw = Netlify.env.get("P2P_ADMIN_PASSWORD") || ""
    const studentPw = Netlify.env.get(STUDENT_PW_ENV[student]) || ""
    let role: Role | null = null
    if (adminPw && same(password, adminPw)) role = "admin"
    else if (studentPw && same(password, studentPw)) role = "student"
    if (!role) return json({ error: "wrong_password" }, 401)
    return json({ token: sign({ student, role, exp: Date.now() + TOKEN_DAYS * 864e5 }), role })
  }

  const auth = verify((req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "") || null)
  if (!auth) return json({ error: "unauthorized" }, 401)
  const key = `${auth.student}/state`

  if (action === "state" && req.method === "GET") {
    const entry = await store().getWithMetadata(key, { type: "json" })
    return json({ role: auth.role, state: entry?.data ?? null, etag: entry?.etag ?? null })
  }

  if (action === "state" && req.method === "PUT") {
    let body: any = {}
    try { body = await req.json() } catch { return json({ error: "bad_request" }, 400) }
    if (!isObj(body.state) || body.state.student !== auth.student) return json({ error: "bad_request" }, 400)
    if (JSON.stringify(body.state).length > 2_000_000) return json({ error: "too_large" }, 413)
    const current = await store().getWithMetadata(key, { type: "json" })
    if ((current?.etag ?? null) !== (body.etag ?? null)) return json({ error: "conflict", state: current?.data ?? null, etag: current?.etag ?? null }, 409)
    const base = isObj(current?.data) ? current!.data : {}
    const next = auth.role === "admin" ? body.state : mergeStudent(base, body.state)
    next.updatedAt = Date.now()
    const res = current
      ? await store().setJSON(key, next, { onlyIfMatch: current.etag })
      : await store().setJSON(key, next, { onlyIfNew: true })
    if (!res.modified) {
      const fresh = await store().getWithMetadata(key, { type: "json" })
      return json({ error: "conflict", state: fresh?.data ?? null, etag: fresh?.etag ?? null }, 409)
    }
    return json({ ok: true, etag: res.etag ?? null, state: next })
  }

  return json({ error: "not_found" }, 404)
}

export const config: Config = {
  path: ["/api/roadmap/login", "/api/roadmap/state"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
}
