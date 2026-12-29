// API for the reusable Passion to Profit student portals (/students/...).
// The admin (David) creates and edits students; a student can only change their own progress.
// Uses the same Netlify environment variables as the roadmap API: P2P_ADMIN_PASSWORD and P2P_TOKEN_SECRET.
// Student passwords are stored only as salted scrypt hashes. The template and student records live in Netlify Blobs, never in this repo.
import type { Config } from "@netlify/functions"
import { getStore } from "@netlify/blobs"
import { createHmac, randomBytes, randomInt, scryptSync, timingSafeEqual } from "node:crypto"

type Obj = Record<string, any>
type Auth = { role: "admin" | "student"; slug: string }
const TOKEN_DAYS = 30
const store = () => getStore({ name: "p2p-students", consistency: "strong" })
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } })
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v)
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const studentKey = (slug: string) => `student/${slug}`
const stateKey = (slug: string) => `state/${slug}`

function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}
function mac(body: string) {
  const s = Netlify.env.get("P2P_TOKEN_SECRET")
  if (!s || s.length < 32) throw new Error("P2P_TOKEN_SECRET is not set")
  return createHmac("sha256", s).update("students:" + body).digest("base64url")
}
function sign(payload: Obj) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + TOKEN_DAYS * 864e5 })).toString("base64url")
  return `${body}.${mac(body)}`
}
async function verify(req: Request): Promise<Auth | null> {
  const [body, sig] = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").split(".")
  if (!body || !sig || !same(sig, mac(body))) return null
  let p: Obj
  try { p = JSON.parse(Buffer.from(body, "base64url").toString()) } catch { return null }
  if (typeof p.exp !== "number" || p.exp < Date.now()) return null
  if (p.role === "admin") return { role: "admin", slug: "" }
  if (p.role !== "student" || !SLUG.test(String(p.slug))) return null
  // A new password or archiving the student signs out every device.
  const rec: Obj | null = await store().get(studentKey(p.slug), { type: "json" })
  return rec && !rec.archived && rec.pwVersion === p.v ? { role: "student", slug: p.slug } : null
}

const hash = (pw: string, salt = randomBytes(16).toString("base64url")) => `${salt}.${scryptSync(pw, salt, 32).toString("base64url")}`
const checkHash = (pw: string, stored: string) => same(hash(pw, stored.split(".")[0]), stored)
const NOBODY = hash(randomBytes(12).toString("hex"))
// Easy to read out and type on a phone. Capital letters and spaces don't matter when a student signs in.
const WORDS = "amber apple arrow autumn beach berry bird bloom blue brave breeze brick bridge bright brook brush candle canyon castle cedar cherry circle city clay clear cliff clock cloud clover coast cobalt comet copper coral cotton crane creek crown crystal dance dawn delta desert dream drift eagle earth echo ember falcon field film flame flash forest frame frost garden glass globe gold grape green harbor hawk hazel honey horizon island ivory jade jazz jet jungle kite lake laser leaf lemon light lime lion lotus lucky lunar magic mango maple marble meadow melon metal mint mirror moon motion mountain music neon night noble north ocean olive onyx orange orbit palm paper peach pearl pepper piano pilot pine planet plum polar prism purple quartz quick quiet radio rain rapid raven river robin rocket royal ruby sage sail sand scarlet shadow shine silver sky smoke snow solar sonic south spark spring star steel stone storm studio sugar summer sun sunset swift tango thunder tiger timber topaz travel tulip velvet violet vivid wave west wild willow wind winter wolf zebra".split(" ")
const newPassword = () => `${WORDS[randomInt(WORDS.length)]}-${WORDS[randomInt(WORDS.length)]}-${randomInt(100, 1000)}`
const plain = (pw: string) => pw.trim().toLowerCase().replace(/\s+/g, "-")
// The password David typed, or a suggested one when left blank. Null when it can't be used: too short, or the admin password, which would open the HQ.
function choosePassword(v: unknown) {
  if (typeof v !== "string" || !v.trim()) return newPassword()
  const pw = v.trim()
  return plain(pw).length < 6 || pw.length > 100 || plain(pw) === plain(Netlify.env.get("P2P_ADMIN_PASSWORD") || "") ? null : pw
}

const TEXT: Record<string, number> = { first: 60, name: 120, agency: 120, city: 80, role: 80, platform: 40, firstVideo: 200, tagline: 400, mission: 4000, brandGoal: 1000, posting: 1000, onboarding: 60000 }
const NUMBERS = ["followersStart", "followersTarget", "previousDeal", "deal1", "deal2"]
const LISTS = ["vision", "markets", "priorities"]
const lines = (v: unknown, max = 40) => (Array.isArray(v) ? v : []).map(x => String(x).trim().slice(0, 1000)).filter(Boolean).slice(0, max)
function cleanProfile(p: Obj) {
  const out: Obj = {}
  for (const [k, max] of Object.entries(TEXT)) if (typeof p[k] === "string" && p[k].trim()) out[k] = p[k].trim().slice(0, max)
  for (const k of NUMBERS) if (typeof p[k] === "number" && Number.isFinite(p[k]) && p[k] >= 0) out[k] = p[k]
  for (const k of LISTS) { const l = lines(p[k]); if (l.length) out[k] = l }
  if (isObj(p.sessions)) {
    out.sessions = {}
    for (let n = 1; n <= 12; n++) {
      const s = p.sessions[n]
      if (!isObj(s)) continue
      const o: Obj = {}
      for (const k of ["title", "objective", "outcome"]) if (typeof s[k] === "string" && s[k].trim()) o[k] = s[k].trim().slice(0, 1000)
      for (const k of ["topics", "live", "assignments"]) if (Array.isArray(s[k])) o[k] = lines(s[k])
      if (Object.keys(o).length) out.sessions[n] = o
    }
  }
  return out
}

// What a student may change. Everything else keeps the stored (admin-controlled) value.
function mergeStudent(stored: Obj, incoming: Obj) {
  const out = structuredClone(stored)
  if (isObj(incoming.checks)) out.checks = incoming.checks
  for (const k of ["deals", "content"]) if (Array.isArray(incoming[k])) out[k] = incoming[k]
  for (const k of ["weeks", "followers"]) if (isObj(incoming[k])) out[k] = incoming[k]
  if (typeof incoming.programNotes === "string") out.programNotes = incoming.programNotes
  if (typeof incoming.mission === "string") out.mission = incoming.mission.slice(0, 4000)
  out.meta = isObj(out.meta) ? out.meta : {}
  if (isObj(incoming.meta)) for (const [id, m] of Object.entries(incoming.meta)) {
    if (!isObj(m) || id === "__proto__") continue
    out.meta[id] = { ...(out.meta[id] || {}), notes: typeof m.notes === "string" ? m.notes : (out.meta[id]?.notes || "") }
  }
  out.notes = isObj(out.notes) ? out.notes : {}
  if (isObj(incoming.notes)) for (const [n, v] of Object.entries(incoming.notes)) {
    if (!isObj(v) || typeof v.questions !== "string" || n === "__proto__") continue
    out.notes[n] = { ...(out.notes[n] || {}), questions: v.questions }
  }
  return out
}

function summary(rec: Obj, state: Obj | null) {
  const count = (o: unknown, f: (k: string, v: any) => boolean) => isObj(o) ? Object.entries(o).filter(([k, v]) => f(k, v)).length : 0
  const reports = isObj(state?.weeks) ? Object.entries(state!.weeks).filter(([, w]: any) => w?.savedAt).map(([k]) => k).sort() : []
  return {
    slug: rec.slug, profile: rec.profile, archived: !!rec.archived, createdAt: rec.createdAt,
    sessions: count(state?.sessions, (_, v) => !!v?.done), lessons: count(state?.checks, (k, v) => k.startsWith("lesson-") && !!v),
    updatedAt: state?.updatedAt || 0, lastReport: reports.at(-1) || "",
  }
}

export default async (req: Request) => {
  const url = new URL(req.url)
  const action = url.pathname.split("/").pop()
  const db = store()
  const read = async () => { try { const b = await req.json(); return isObj(b) ? b : {} } catch { return {} as Obj } }

  if (action === "login" && req.method === "POST") {
    const b = await read()
    const slug = String(b.student || ""), password = String(b.password || "").slice(0, 200)
    if (!password) return json({ error: "bad_request" }, 400)
    const admin = Netlify.env.get("P2P_ADMIN_PASSWORD") || ""
    if (admin && same(password, admin)) return json({ token: sign({ role: "admin" }), role: "admin" })
    const rec: Obj | null = SLUG.test(slug) ? await db.get(studentKey(slug), { type: "json" }) : null
    const ok = checkHash(plain(password), rec?.pwHash || NOBODY)
    if (!rec || rec.archived || !ok) return json({ error: "wrong_password" }, 401)
    return json({ token: sign({ role: "student", slug, v: rec.pwVersion }), role: "student" })
  }

  const auth = await verify(req)
  if (!auth) return json({ error: "unauthorized" }, 401)
  const admin = auth.role === "admin"
  const slug = admin ? String(url.searchParams.get("student") || "") : auth.slug
  if (!admin && url.searchParams.get("student") !== auth.slug) return json({ error: "unauthorized" }, 401)

  if (action === "template") {
    if (!admin) return json({ error: "forbidden" }, 403)
    if (req.method === "GET") return json({ template: await db.get("template", { type: "json" }) })
    if (req.method === "PUT") {
      const { template: t } = await read()
      if (!isObj(t) || !Array.isArray(t.sessions) || t.sessions.length !== 12 || !Array.isArray(t.program) || !Array.isArray(t.months) || !isObj(t.defaults)) return json({ error: "bad_template" }, 400)
      await db.setJSON("template", t)
      return json({ ok: true })
    }
  }

  // David's resource library. Null until the first edit; the HQ then shows a starter list built from the template.
  if (action === "resources") {
    if (!admin) return json({ error: "forbidden" }, 403)
    if (req.method === "GET") return json({ items: await db.get("resources", { type: "json" }) })
    if (req.method === "PUT") {
      const { items } = await read()
      if (!Array.isArray(items) || items.length > 500) return json({ error: "bad_request" }, 400)
      const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")
      const out = items.filter(isObj).map(x => ({ id: str(x.id, 40), group: str(x.group, 60), title: str(x.title, 160), url: str(x.url, 2000), note: str(x.note, 600) }))
      if (out.length !== items.length || out.some(x => !x.id || !x.group || !x.title || !/^https?:\/\/\S+$/i.test(x.url))) return json({ error: "bad_request" }, 400)
      await db.setJSON("resources", out)
      return json({ ok: true, items: out })
    }
  }

  if (action === "list" && req.method === "GET") {
    if (!admin) return json({ error: "forbidden" }, 403)
    const { blobs } = await db.list({ prefix: "student/" })
    const students = await Promise.all(blobs.map(async b => {
      const rec = await db.get(b.key, { type: "json" }) as Obj | null
      return rec && summary(rec, await db.get(stateKey(rec.slug), { type: "json" }))
    }))
    return json({ students: students.filter(Boolean), hasTemplate: !!(await db.getMetadata("template")) })
  }

  if (!SLUG.test(slug) || slug.length > 60) return json({ error: "bad_request" }, 400)

  if (action === "student") {
    if (req.method === "GET") {
      const [rec, template] = await Promise.all([db.get(studentKey(slug), { type: "json" }) as Promise<Obj | null>, db.get("template", { type: "json" })])
      return rec && template ? json({ role: auth.role, slug, profile: rec.profile, template }) : json({ error: "not_found" }, 404)
    }
    if (!admin) return json({ error: "forbidden" }, 403)
    const b = await read()
    if (req.method === "POST") {
      const profile = cleanProfile(isObj(b.profile) ? b.profile : {})
      if (!profile.first || !profile.name) return json({ error: "missing_fields" }, 400)
      const password = choosePassword(b.password)
      if (!password) return json({ error: "bad_password" }, 400)
      const res = await db.setJSON(studentKey(slug), { slug, profile, pwHash: hash(plain(password)), pwVersion: randomBytes(6).toString("hex"), createdAt: Date.now() }, { onlyIfNew: true })
      return res.modified ? json({ ok: true, password }, 201) : json({ error: "exists" }, 409)
    }
    if (req.method === "PATCH") {
      const rec: Obj | null = await db.get(studentKey(slug), { type: "json" })
      if (!rec) return json({ error: "not_found" }, 404)
      let password: string | undefined
      if (isObj(b.profile)) {
        rec.profile = cleanProfile(b.profile)
        if (!rec.profile.first || !rec.profile.name) return json({ error: "missing_fields" }, 400)
      }
      if (typeof b.archived === "boolean") rec.archived = b.archived
      if (b.newPassword === true) {
        const chosen = choosePassword(b.password)
        if (!chosen) return json({ error: "bad_password" }, 400)
        password = chosen; rec.pwHash = hash(plain(password)); rec.pwVersion = randomBytes(6).toString("hex") }
      await db.setJSON(studentKey(slug), rec)
      return json({ ok: true, password })
    }
  }

  if (action === "state") {
    const key = stateKey(slug)
    const current = await db.getWithMetadata(key, { type: "json" })
    if (req.method === "GET") return json({ role: auth.role, state: current?.data ?? null, etag: current?.etag ?? null })
    if (req.method === "PUT") {
      const b = await read()
      if (!isObj(b.state) || b.state.student !== slug) return json({ error: "bad_request" }, 400)
      if (JSON.stringify(b.state).length > 2_000_000) return json({ error: "too_large" }, 413)
      if (!(await db.getMetadata(studentKey(slug)))) return json({ error: "not_found" }, 404)
      const conflict = (e: any) => json({ error: "conflict", state: e?.data ?? null, etag: e?.etag ?? null }, 409)
      if ((current?.etag ?? null) !== (b.etag ?? null)) return conflict(current)
      const base = isObj(current?.data) ? current!.data : { student: slug }
      const next: Obj = admin ? b.state : mergeStudent(base, b.state)
      next.updatedAt = Date.now()
      const res = await db.setJSON(key, next, current?.etag ? { onlyIfMatch: current.etag } : { onlyIfNew: true })
      if (!res.modified) return conflict(await db.getWithMetadata(key, { type: "json" }))
      return json({ ok: true, etag: res.etag ?? null, state: next })
    }
  }
  return json({ error: "not_found" }, 404)
}

export const config: Config = {
  path: ["/api/students/login", "/api/students/list", "/api/students/student", "/api/students/state", "/api/students/template", "/api/students/resources"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
}
