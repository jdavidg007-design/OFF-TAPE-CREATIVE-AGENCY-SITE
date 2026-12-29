// API for the reusable Passion to Profit student portals (/students/...).
// The admin (David) creates and edits students; a student can only change their own progress.
// Uses the same Netlify environment variables as the roadmap API: P2P_ADMIN_PASSWORD and P2P_TOKEN_SECRET.
// Student passwords are stored only as salted scrypt hashes. The template and student records live in Netlify Blobs, never in this repo.
import type { Config } from "@netlify/functions"
import { getStore } from "@netlify/blobs"
import ICAL from "ical.js"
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
      for (const k of ["title", "objective", "outcome"]) if (typeof s[k] === "string" && s[k].trim()) o[k] = s[k].trim().slice(0, 3000)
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
    updatedAt: state?.studentAt ?? state?.updatedAt ?? 0, doneSessions: Object.keys(state?.sessions || {}).filter(k => state!.sessions[k]?.done).map(Number), lastReport: reports.at(-1) || "",
  }
}

// ---- HQ records: only the admin can read or write these. Private notes, payments and leads never reach a student's portal. ----
const day = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "")
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")
const amount = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e9 ? Math.round(v * 100) / 100 : 0)
const web = (v: unknown) => { const s = text(v, 1000); return /^https:\/\/\S+$/i.test(s) ? s : "" }
const rows = (v: unknown, max: number, f: (x: Obj) => Obj) => (Array.isArray(v) ? v : []).filter(isObj).filter(x => text(x.id, 40)).slice(0, max).map(x => ({ id: text(x.id, 40), ...f(x) }))
const cleanStudent = (d: Obj) => ({
  email: text(d.email, 200), phone: text(d.phone, 60), total: amount(d.total),
  notes: rows(d.notes, 1000, x => ({ at: Number(x.at) || 0, text: text(x.text, 10000) })).filter(x => x.text),
  calls: rows(d.calls, 200, x => ({ n: Number.isInteger(x.n) && x.n >= 0 && x.n <= 12 ? x.n : 0, start: Number(x.start) || 0, mins: Math.min(Math.max(Number(x.mins) || 60, 5), 600), link: web(x.link) })).filter(x => x.start),
  payments: rows(d.payments, 300, x => ({ amount: amount(x.amount), due: day(x.due), paid: day(x.paid), note: text(x.note, 300) })).filter(x => x.amount),
})
const cleanLeads = (d: Obj) => ({ items: rows(d.items, 2000, x => ({ name: text(x.name, 120), contact: text(x.contact, 200), stage: text(x.stage, 40), next: day(x.next), note: text(x.note, 4000), at: Number(x.at) || 0 })).filter(x => x.name) })
// The only address the server will fetch: Google Calendar's own iCal link.
const ICAL_URL = /^https:\/\/calendar\.google\.com\/calendar\/ical\/[^\s?#]+\/basic\.ics$/

async function calendarEvents(url: string, from: number, to: number) {
  const r = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(8000) })
  if (!r.ok) throw new Error("calendar " + r.status)
  const ics = await r.text()
  if (!ics.startsWith("BEGIN:VCALENDAR")) throw new Error("not a calendar")
  // Old one-off events are skipped before parsing, so a calendar with years of history stays quick.
  const min = new Date(from - 40 * 864e5).toISOString().slice(0, 10).replace(/-/g, "")
  const cal = new ICAL.Component(ICAL.parse(ics.replace(/BEGIN:VEVENT[\s\S]*?END:VEVENT\r?\n?/g, e => /\nRRULE|\nRDATE|\nRECURRENCE-ID/.test(e) || (/\nDTSTART[^:\r\n]*:(\d{8})/.exec(e)?.[1] || "0") >= min ? e : "")))
  for (const z of cal.getAllSubcomponents("vtimezone")) ICAL.TimezoneService.register(z)
  const series = new Map<string, any[]>()
  for (const e of cal.getAllSubcomponents("vevent")) { const id = String(e.getFirstPropertyValue("uid")); series.set(id, [...(series.get(id) || []), e]) }
  const out: Obj[] = []
  const add = (item: any, s: any, e: any) => {
    const start = s.toJSDate().getTime(), end = e.toJSDate().getTime()
    if (end < from || start > to || String(item.component.getFirstPropertyValue("status")).toUpperCase() === "CANCELLED") return
    const about = String(item.description || ""), place = String(item.location || "")
    out.push({ title: String(item.summary || "Busy").slice(0, 300), allDay: s.isDate, start, end, day: s.isDate ? s.toString().slice(0, 10) : "", until: s.isDate ? e.toString().slice(0, 10) : "", ref: /P2P-CALL-([a-z0-9]+)/i.exec(about)?.[1] || "", link: /https:\/\/[\w.-]*zoom\.us\/[^\s"<>]+/i.exec(place + " " + about)?.[0] || "" })
  }
  for (const list of series.values()) {
    const master = list.find(e => !e.hasProperty("recurrence-id")), changed = list.filter(e => e !== master)
    if (!master) { for (const e of changed) { const v = new ICAL.Event(e); add(v, v.startDate, v.endDate) } continue }
    const ev = new ICAL.Event(master, { exceptions: changed })
    if (!ev.isRecurring()) { add(ev, ev.startDate, ev.endDate); continue }
    const it = ev.iterator()
    for (let next = it.next(), n = 0; next && n < 20000 && next.toJSDate().getTime() <= to; next = it.next(), n++) {
      if (next.toJSDate().getTime() < from - 40 * 864e5) continue
      const o = ev.getOccurrenceDetails(next)
      add(o.item, o.startDate, o.endDate)
    }
  }
  return out.sort((a, b) => a.start - b.start).slice(0, 3000)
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

  if (action === "hq" || action === "calendar") {
    if (!admin) return json({ error: "forbidden" }, 403)
    const settings = await db.getWithMetadata("hq/settings", { type: "json" }) as Obj | null
    const shown = (d: Obj | undefined) => ({ zoom: d?.zoom || "", hasCalendar: !!d?.ical }) // the private calendar link never goes back to the browser

    if (action === "calendar") {
      if (!settings?.data?.ical) return json({ connected: false, events: [] })
      const from = Number(url.searchParams.get("from")), to = Number(url.searchParams.get("to"))
      if (!(from > 0) || !(to > from) || to - from > 100 * 864e5) return json({ error: "bad_request" }, 400)
      try { return json({ connected: true, events: await calendarEvents(settings.data.ical, from, to) }) } catch (e) { console.error("calendar read failed", (e as Error).name); return json({ error: "calendar_unreadable" }, 502) }
    }
    if (req.method === "GET") {
      const { blobs } = await db.list({ prefix: "hq/student/" })
      const all = await Promise.all(blobs.map(async b => [b.key.slice("hq/student/".length), await db.getWithMetadata(b.key, { type: "json" })] as const))
      const leads = await db.getWithMetadata("hq/leads", { type: "json" }) as Obj | null
      return json({ students: Object.fromEntries(all.filter(([, d]) => d).map(([k, d]: any) => [k, { data: d.data, etag: d.etag }])), leads: { data: leads?.data ?? { items: [] }, etag: leads?.etag ?? null }, settings: { data: shown(settings?.data), etag: settings?.etag ?? null } })
    }
    if (req.method === "PUT") {
      const b = await read(), d = isObj(b.data) ? b.data : {}
      const who = /^student\/(.+)$/.exec(String(b.key))?.[1]
      let clean: Obj
      if (who) { if (!SLUG.test(who) || !(await db.getMetadata(studentKey(who)))) return json({ error: "not_found" }, 404); clean = cleanStudent(d) }
      else if (b.key === "leads") clean = cleanLeads(d)
      else if (b.key === "settings") {
        const ical = text(d.ical, 1000)
        if (ical && !ICAL_URL.test(ical)) return json({ error: "bad_calendar_link" }, 400)
        if (text(d.zoom, 1000) && !web(d.zoom)) return json({ error: "bad_zoom_link" }, 400)
        if (ical) try { await calendarEvents(ical, Date.now(), Date.now() + 864e5) } catch { return json({ error: "calendar_unreadable" }, 502) }
        clean = { zoom: web(d.zoom), ical: d.removeCalendar === true ? "" : ical || settings?.data?.ical || "" }
      } else return json({ error: "bad_request" }, 400)
      if (JSON.stringify(clean).length > 2_000_000) return json({ error: "too_large" }, 413)
      const show = (x: any) => b.key === "settings" ? shown(x) : x
      const res = await db.setJSON("hq/" + b.key, clean, b.etag ? { onlyIfMatch: String(b.etag) } : { onlyIfNew: true })
      if (!res.modified) { const now = await db.getWithMetadata("hq/" + b.key, { type: "json" }) as Obj | null; return json({ error: "conflict", data: show(now?.data), etag: now?.etag ?? null }, 409) }
      return json({ ok: true, data: show(clean), etag: res.etag ?? null })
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
      // When the student was last active; the admin's own edits don't count.
      next.studentAt = admin ? base.studentAt ?? base.updatedAt ?? 0 : next.updatedAt
      const res = await db.setJSON(key, next, current?.etag ? { onlyIfMatch: current.etag } : { onlyIfNew: true })
      if (!res.modified) return conflict(await db.getWithMetadata(key, { type: "json" }))
      return json({ ok: true, etag: res.etag ?? null, state: next })
    }
  }
  return json({ error: "not_found" }, 404)
}

export const config: Config = {
  path: ["/api/students/login", "/api/students/list", "/api/students/student", "/api/students/state", "/api/students/template", "/api/students/resources", "/api/students/hq", "/api/students/calendar"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
}
