// The admin's HQ tabs: Today, student pages, Calendar, Payments and Leads. shell.js passes in the shared helpers.
window.P2P_HQ = ({ app, esc, call, screen, header, tabs, loading, failed, copy, money, ago, week, expired, students, template, editStudent, newStudent, portalUrl, signOut }) => {
  const DAY = 864e5
  const pad = n => String(n).padStart(2, "0")
  const key = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  const local = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d) }
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  const fDay = d => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  const fTime = d => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  const fZone = d => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" })
  const nice = k => local(k).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  const active = () => students().filter(s => !s.archived)
  const title = n => n ? `Session ${n}` : "Call"
  const STAGES = ["New", "In conversation", "Call booked", "Offer sent", "Enrolled", "Not now"]
  const OFFLINE = "Can't reach the portal. Try again."

  // ---- Data ----
  let docs = null, cal = { connected: false, events: [], error: "" }, near = null
  const EMPTY = { email: "", phone: "", total: 0, notes: [], calls: [], payments: [] }
  const rec = slug => ({ ...EMPTY, ...(docs.students[slug]?.data || {}) })
  async function load() {
    const r = await call("GET", "hq")
    if (r.status === 401) { expired(); return false }
    if (r.status !== 200) throw new Error("load")
    docs = r.body
    return true
  }
  async function loadCalendar(from, to) {
    try {
      const r = await call("GET", "calendar", null, "", `from=${from}&to=${to}`)
      cal = r.status === 200 ? { ...r.body, error: "", seen: [[from, to]] } : { connected: true, events: [], error: "Your Google Calendar didn't load. The private link may have been reset; open Calendar setup and paste it again." }
    } catch { cal = { connected: true, events: [], error: "Your Google Calendar didn't load. Refresh to try again." } }
  }
  // The next 90 days are always loaded, so call lists stay right while another month is on screen.
  async function loadNear() { const t = plus(new Date(), 0); await loadCalendar(plus(t, -1).getTime(), plus(t, 90).getTime()); near = cal }
  async function loadMonth(from, to) {
    await loadNear()
    if (cal.error || !cal.connected || (from >= near.seen[0][0] && to <= near.seen[0][1])) return
    await loadCalendar(from, to)
    if (cal.error) return
    const k = e => [e.start, e.end, e.title, e.ref].join("|"), had = new Set(near.events.map(k))
    cal = { ...cal, seen: [...near.seen, ...cal.seen], events: [...near.events, ...cal.events.filter(e => !had.has(k(e)))] }
  }
  const covered = t => (cal.seen || []).some(([a, b]) => t >= a && t <= b)
  const onDay = (e, k) => { const a = local(k); return e.allDay ? e.day === k || (e.day < k && e.until > k) : e.start < plus(a, 1).getTime() && (e.end > a.getTime() || e.start >= a.getTime()) }
  // Saves one record. If another device saved first, the change is applied to that newer version.
  async function save(k, change) {
    const slug = /^student\/(.+)$/.exec(k)?.[1]
    const get = () => slug ? docs.students[slug] : docs[k]
    const set = v => { if (slug) docs.students[slug] = v; else docs[k] = v }
    for (let n = 0; n < 3; n++) {
      const data = structuredClone(slug ? rec(slug) : get().data)
      change(data)
      const r = await call("PUT", "hq", { key: k, data, etag: get()?.etag ?? null })
      if (r.status === 200) { set({ data: r.body.data, etag: r.body.etag }); return }
      if (r.status === 401) throw new Error("You were signed out. Open this page in a new tab, sign in, then save again.")
      if (r.status !== 409) throw Object.assign(new Error("That didn't save. Try again."), { code: r.body?.error })
      set({ data: r.body.data ?? (slug ? structuredClone(EMPTY) : k === "leads" ? { items: [] } : {}), etag: r.body.etag })
    }
    throw new Error("That didn't save. Try again.")
  }
  // Changes the progress a student sees in their own portal.
  async function saveState(slug, change) {
    for (let n = 0; n < 3; n++) {
      const g = await call("GET", "state", null, slug)
      if (g.status !== 200) break
      const state = g.body.state || { student: slug }
      state.sessions ||= {}
      change(state)
      const p = await call("PUT", "state", { state, etag: g.body.etag }, slug)
      if (p.status === 200) { const s = students().find(x => x.slug === slug); s.doneSessions = Object.keys(state.sessions).filter(k => state.sessions[k]?.done).map(Number); s.sessions = s.doneSessions.length; return state }
      if (p.status !== 409) break
    }
    throw new Error("The student's portal didn't update. Try again.")
  }
  const say = e => /\.$/.test(e?.message || "") ? e.message : OFFLINE

  // Calls saved in the HQ, using Google Calendar's time when the event was moved there.
  const calls = () => active().flatMap(s => rec(s.slug).calls.map(c => {
    const g = cal.events.find(e => e.ref === c.id)
    return { ...c, s, g, moved: !!g && !g.allDay && g.start !== c.start, at: g && !g.allDay ? g.start : c.start }
  })).sort((a, b) => a.at - b.at)
  const upcoming = slug => calls().filter(c => c.at + c.mins * 6e4 > Date.now() && (!slug || c.s.slug === slug))
  function google(c) {
    const p = c.s.profile, z = t => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ""), link = c.link || docs.settings.data.zoom, t = c.n ? template().sessions[c.n - 1] : null
    const q = new URLSearchParams({ action: "TEMPLATE", text: `Passion to Profit: ${title(c.n)} with ${p.first}`, dates: `${z(c.start)}/${z(c.start + c.mins * 6e4)}`, details: `${link ? `Zoom: ${link}\n\n` : ""}${t ? `Session ${c.n} of 12\n` : ""}Portal: ${portalUrl(c.s.slug)}\n\nP2P-CALL-${c.id}` })
    if (link) q.set("location", link)
    const mail = rec(c.s.slug).email
    if (mail) q.set("add", mail)
    return "https://calendar.google.com/calendar/render?" + q
  }
  const when = c => { const d = new Date(c.at); return `${fDay(d)}, ${fTime(d)}` }
  const callRow = (c, name = true) => {
    const link = c.link || c.g?.link || docs.settings.data.zoom
    return `<div class="rs" data-call="${esc(c.id)}" data-slug="${esc(c.s.slug)}"><div><b>${name ? `<a href="#student/${esc(c.s.slug)}">${esc(c.s.profile.name)}</a> · ` : ""}${title(c.n)}</b><p class="mu sm">${when(c)} · ${c.mins} min${c.g ? " · On your Google Calendar" : cal.connected && !cal.error && covered(c.start) ? " · Not on your Google Calendar yet" : ""}${c.moved ? " · Moved in Google Calendar" : ""}</p></div>
      <div class="row">${c.moved ? `<button data-do="sync">Update student's portal</button>` : ""}${link ? `<a class="b go" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Open Zoom</a>` : ""}${c.g ? "" : `<a class="b" href="${esc(google(c))}" target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>`}<button class="t" data-do="edit">Change</button></div></div>`
  }
  const portalDate = (slug, n, at) => n ? saveState(slug, st => { const d = at && new Date(at); st.sessions[n] = { ...(st.sessions[n] || {}), date: at ? nice(key(d)) : "", time: at ? fZone(d) : "" } }) : null

  // ---- Shared page parts ----
  const page = (on, h1, sub, right, body) => {
    const $ = screen(`<div class="in">${header(`<button class="t" id="so">Sign out</button>`)}${tabs(on)}<div class="hd"><div><h1>${h1}</h1>${sub ? `<p class="mu">${sub}</p>` : ""}</div>${right || ""}</div>${body}</div>`)
    $("#so").onclick = signOut
    return $
  }
  const box = (h, body, empty) => `<section class="rg"><h2>${h}</h2><div class="cd">${body || `<p class="mu nil">${empty}</p>`}</div></section>`
  const stat = list => `<div class="cd pr hq">${list.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>`
  const inp = (name, label, v = "", o = "") => `<label>${label}<input name="${name}" value="${esc(v)}" autocomplete="off" ${o}></label>`
  // One open form at a time, placed after `at`. fields() is the inner HTML; submit(values) saves; again() redraws.
  function sheet(at, fields, label, submit, again, remove) {
    app.querySelector(".re")?.remove()
    const f = document.createElement("form"); f.className = "cd re"; f.noValidate = true
    f.innerHTML = `${fields}<div class="row"><button class="go">${label}</button><button type="button" class="t" data-x>Cancel</button>${remove ? `<button type="button" class="t" data-d>Remove</button>` : ""}<span class="er sm" role="status"></span></div>`
    at.after(f)
    const er = f.querySelector(".er")
    const run = async (b, job) => { b.disabled = true; er.textContent = ""; try { await job(); keep(again) } catch (e) { er.textContent = e.field ? e.field : say(e); b.disabled = false } }
    f.querySelector("[data-x]").onclick = () => f.remove()
    f.onsubmit = e => { e.preventDefault(); run(f.querySelector(".go"), () => submit(Object.fromEntries(new FormData(f)))) }
    const d = f.querySelector("[data-d]")
    if (d) d.onclick = () => { if (d.dataset.sure) return run(d, remove); d.dataset.sure = 1; d.textContent = "Press again to remove" }
    f.querySelector("input:not([type=hidden]),select,textarea")?.focus()
    f.scrollIntoView({ block: "nearest" })
    return f
  }
  // Redraws without losing the place on the page.
  const keep = async again => { const y = window.scrollY; await again(); window.scrollTo(0, y) }
  const need = m => { throw Object.assign(new Error(m), { field: m }) }
  const options = (list, on) => list.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(on) ? "selected" : ""}>${esc(l)}</option>`).join("")
  const dollars = v => { const m = /^\$?\s*([\d,]+(?:\.\d{1,2})?)$/.exec(v.trim()); return m ? Number(m[1].replace(/,/g, "")) : NaN }

  // ---- Scheduling ----
  function schedule(at, { slug, n, c, date }, again) {
    const list = active()
    if (!list.length) return
    const nextN = s => { for (let i = 1; i <= 12; i++) if (!s.doneSessions.includes(i) && !upcoming(s.slug).some(x => x.n === i)) return i; return 0 }
    const pick = list.find(s => s.slug === (c?.s.slug || slug)) || list[0], d = c ? new Date(c.at) : null, lock = c?.g ? "disabled" : "", fresh = id()
    const f = sheet(at, `<label>Student<select name="slug" ${c ? "disabled" : ""}>${options(list.map(s => [s.slug, s.profile.name]), pick.slug)}</select></label>
      <label>Session<select name="n">${options([...template().sessions.map(s => [s.n, `Session ${s.n}: ${s.title}`]), [0, "Other call"]], c ? c.n : n ?? nextN(pick))}</select></label>
      ${inp("date", "Date", d ? key(d) : date || "", `type="date" ${lock}`)}${inp("time", "Time", d ? `${pad(d.getHours())}:${pad(d.getMinutes())}` : "", `type="time" ${lock}`)}
      ${inp("mins", "Length in minutes", c?.mins || 60, `inputmode="numeric" ${lock}`)}${inp("link", "Zoom link for this call", c?.link || "", `inputmode="url" placeholder="${esc(docs.settings.data.zoom || "https://zoom.us/j/…")}"`)}
      ${inp("email", "Student's email, to invite them", rec(pick.slug).email, `type="email"`)}`, c ? "Save call" : "Schedule call", async v => {
      const who = c?.s.slug || v.slug
      if (!lock && !v.date) need("Pick a date.")
      if (!lock && !v.time) need("Pick a time.")
      const start = lock ? c.at : new Date(`${v.date}T${v.time}`).getTime(), mins = lock ? c.mins : Number(v.mins), num = Number(v.n)
      if (!(mins >= 5 && mins <= 600)) need("Use a length between 5 and 600 minutes.")
      if (v.link && !/^https:\/\/\S+$/i.test(v.link.trim())) need("The Zoom link should start with https://")
      if (v.email && !/^\S+@\S+\.\S+$/.test(v.email.trim())) need("Check the email address.")
      const x = { id: c?.id || fresh, n: num, start, mins, link: v.link.trim() }
      await save("student/" + who, r => { r.calls = [...r.calls.filter(y => y.id !== x.id), x]; r.email = v.email.trim() })
      if (c?.n && c.n !== num) await portalDate(who, c.n, 0)
      await portalDate(who, num, start)
    }, again, c && (async () => { await save("student/" + c.s.slug, r => { r.calls = r.calls.filter(y => y.id !== c.id) }); await portalDate(c.s.slug, c.n, 0) }))
    f.elements.slug.onchange = e => { const s = list.find(x => x.slug === e.target.value); f.elements.n.value = nextN(s); f.elements.email.value = rec(s.slug).email }
    if (c?.g) { const p = document.createElement("p"); p.className = "mu sm wide"; p.textContent = "This call is on your Google Calendar. Move it there and the new time shows here, so the student's invite stays right. If you remove it here, delete it there too."; f.querySelector(".row").before(p) }
  }
  const wireCalls = again => app.querySelectorAll("[data-call]").forEach(el => {
    const c = calls().find(x => x.id === el.dataset.call)
    el.querySelectorAll("[data-do]").forEach(b => { b.onclick = async () => {
      if (b.dataset.do === "edit") return schedule(el, { c }, again)
      b.disabled = true
      try { await save("student/" + c.s.slug, r => { r.calls.find(x => x.id === c.id).start = c.at }); await portalDate(c.s.slug, c.n, c.at); keep(again) } catch (e) { b.disabled = false; b.textContent = "Try again" }
    } })
  })

  // ---- Payments ----
  const pay = slug => { const r = rec(slug), paid = r.payments.filter(p => p.paid).reduce((n, p) => n + p.amount, 0), planned = r.payments.reduce((n, p) => n + p.amount, 0), total = Math.max(r.total, planned); return { ...r, sum: paid, owes: total - paid, total, late: r.payments.filter(p => !p.paid && p.due && p.due < key()) } }
  const payRow = (p, slug) => `<div class="rs" data-pay="${esc(p.id)}" data-slug="${esc(slug)}"><div><b>${money(p.amount)}</b><p class="mu sm">${p.paid ? `Paid ${nice(p.paid)}` : p.due ? `${p.due < key() ? `<span class="er">Overdue</span>, was due` : "Due"} ${nice(p.due)}` : "No due date"}${p.note ? " · " + esc(p.note) : ""}</p></div><div class="row">${p.paid ? "" : `<button data-do="paid">Mark paid</button>`}<button class="t" data-do="edit">Edit</button></div></div>`
  function payForm(at, slug, p, again) {
    const fresh = id()
    sheet(at, `${inp("amount", "Amount ($)", p?.amount ?? "", `inputmode="decimal"`)}${inp("due", "Due date", p?.due, `type="date"`)}${inp("paid", "Date paid (blank if not yet)", p?.paid, `type="date"`)}${inp("note", "Note", p?.note, `placeholder="For example: Zelle, 2 of 3"`)}`, p ? "Save payment" : "Add payment", async v => {
      const n = dollars(v.amount)
      if (!(n > 0)) need("Add an amount, such as 1500.")
      const x = { id: p?.id || fresh, amount: n, due: v.due, paid: v.paid, note: v.note.trim() }
      await save("student/" + slug, r => { r.payments = p ? r.payments.map(y => y.id === p.id ? x : y) : [...r.payments.filter(y => y.id !== x.id), x] })
    }, again, p && (() => save("student/" + slug, r => { r.payments = r.payments.filter(y => y.id !== p.id) })))
  }
  const totalForm = (at, slug, again) => sheet(at, inp("total", "Total price of the program ($)", rec(slug).total || "", `inputmode="decimal"`), "Save total", async v => { const n = v.total.trim() ? dollars(v.total) : 0; if (Number.isNaN(n)) need("Use a plain amount, such as 5000."); await save("student/" + slug, r => { r.total = n }) }, again)
  const wirePay = again => app.querySelectorAll("[data-pay]").forEach(el => {
    const slug = el.dataset.slug, p = rec(slug).payments.find(x => x.id === el.dataset.pay)
    el.querySelectorAll("[data-do]").forEach(b => { b.onclick = async () => {
      if (b.dataset.do === "edit") return payForm(el, slug, p, again)
      b.disabled = true
      try { await save("student/" + slug, r => { r.payments.find(x => x.id === p.id).paid = key() }); keep(again) } catch { b.disabled = false; b.textContent = "Try again" }
    } })
  })
  const byDue = (a, b) => (a.paid ? 1 : 0) - (b.paid ? 1 : 0) || (a.paid ? b.paid.localeCompare(a.paid) : (a.due || "9").localeCompare(b.due || "9"))
  function payments() {
    const all = students().filter(s => !s.archived || rec(s.slug).payments.length).map(s => ({ s, ...pay(s.slug) }))
    const month = key().slice(0, 7), sum = f => all.reduce((n, x) => n + f(x), 0)
    const $ = page("payments", "Payments", "What each student paid, what they owe and when it's due. You enter these yourself; no money moves through this page.", "", `${stat([[money(sum(x => x.payments.filter(p => p.paid.startsWith(month)).reduce((n, p) => n + p.amount, 0))), "Collected this month"], [money(sum(x => x.sum)), "Collected in total"], [money(sum(x => x.owes)), "Still owed"], [money(sum(x => x.late.reduce((n, p) => n + p.amount, 0))), "Overdue"]])}
      ${all.map(x => `<section class="rg" data-p="${esc(x.s.slug)}"><div class="sp"><h2>${esc(x.s.profile.name)}</h2><div class="row"><button data-add>Add payment</button><button class="t" data-total>Set total price</button></div></div><div class="cd"><p class="mu nil">${x.total ? `${money(x.sum)} paid of ${money(x.total)} · ${x.owes ? money(x.owes) + " still owed" : "paid in full"}` : "No payments added yet."}</p>${x.payments.sort(byDue).map(p => payRow(p, x.s.slug)).join("")}</div></section>`).join("") || `<div class="cd rg"><h2>No students yet</h2></div>`}`)
    app.querySelectorAll("[data-p]").forEach(el => { const at = el.querySelector(".sp"); el.querySelector("[data-add]").onclick = () => payForm(at, el.dataset.p, null, payments); el.querySelector("[data-total]").onclick = () => totalForm(at, el.dataset.p, payments) })
    wirePay(payments)
  }

  // ---- Leads ----
  let stage = ""
  function leads() {
    const items = docs.leads.data.items, open = items.filter(l => !["Enrolled", "Not now"].includes(l.stage))
    const shown = items.filter(l => !stage || l.stage === stage)
    const $ = page("leads", "Leads", "Everyone interested in joining, from first message to enrolled.", `<button class="go" id="ad">Add lead</button>`, `${stat([[open.length, "Open leads"], [open.filter(l => l.next && l.next <= key()).length, "Follow-ups due"], [items.filter(l => l.stage === "Offer sent").length, "Offers sent"], [items.filter(l => l.stage === "Enrolled").length, "Enrolled"]])}
      <div class="fl" role="group" aria-label="Show">${[["", "All"], ...STAGES.map(s => [s, s])].map(([v, l]) => `<button data-f="${v}" aria-pressed="${v === stage}">${l}</button>`).join("")}</div>
      ${STAGES.filter(g => shown.some(l => l.stage === g)).map(g => box(g, shown.filter(l => l.stage === g).sort((a, b) => (a.next || "9").localeCompare(b.next || "9") || b.at - a.at).map(l => leadRow(l)).join(""))).join("") || `<div class="cd rg"><h2>${items.length ? "Nobody in this stage" : "No leads yet"}</h2><p class="mu" style="margin-top:10px">${items.length ? "" : "Add the next person who asks about the program."}</p></div>`}`)
    $("#ad").onclick = () => leadForm($(".hd"), null, leads)
    app.querySelectorAll("[data-f]").forEach(b => { b.onclick = () => { stage = b.dataset.f; leads() } })
    wireLeads(leads)
  }
  const leadRow = l => `<div class="rs" data-lead="${esc(l.id)}"><div><b>${esc(l.name)}</b><p class="mu sm">${[l.contact && esc(l.contact), l.next && `${l.next < key() ? `<span class="er">Follow-up was due</span>` : "Follow up"} ${nice(l.next)}`, l.note && esc(l.note)].filter(Boolean).join(" · ") || "No details yet"}</p></div><div class="row"><select aria-label="Stage for ${esc(l.name)}">${options(STAGES.map(s => [s, s]), l.stage)}</select>${l.stage === "Enrolled" ? `<button data-do="make">Create portal</button>` : ""}<button class="t" data-do="edit">Edit</button></div></div>`
  function leadForm(at, l, again) {
    const fresh = id()
    sheet(at, `${inp("name", "Name", l?.name)}${inp("contact", "Instagram, phone or email", l?.contact)}<label>Stage<select name="stage">${options(STAGES.map(s => [s, s]), l?.stage || "New")}</select></label>${inp("next", "Next follow-up", l?.next, `type="date"`)}<label class="wide">Notes<textarea name="note" rows="3">${esc(l?.note)}</textarea></label>`, l ? "Save lead" : "Add lead", async v => {
      if (!v.name.trim()) need("Add a name.")
      const x = { id: l?.id || fresh, at: l?.at || Date.now(), name: v.name.trim(), contact: v.contact.trim(), stage: v.stage, next: v.next, note: v.note.trim() }
      await save("leads", d => { d.items = l ? d.items.map(y => y.id === l.id ? x : y) : [...d.items.filter(y => y.id !== x.id), x] })
    }, again, l && (() => save("leads", d => { d.items = d.items.filter(y => y.id !== l.id) })))
  }
  const wireLeads = again => app.querySelectorAll("[data-lead]").forEach(el => {
    const l = docs.leads.data.items.find(x => x.id === el.dataset.lead)
    el.querySelector("select").onchange = async e => { const v = e.target.value; e.target.disabled = true; try { await save("leads", d => { d.items.find(x => x.id === l.id).stage = v }); keep(again) } catch { e.target.value = l.stage; e.target.disabled = false } }
    el.querySelectorAll("[data-do]").forEach(b => { b.onclick = () => b.dataset.do === "make" ? newStudent(l.name) : leadForm(el, l, again) })
  })

  // ---- Today ----
  function attention() {
    const now = new Date(), out = [], lastWeek = key(plus(now, ((7 - now.getDay()) % 7) - 7)), next = upcoming()
    for (const s of active()) {
      const why = [], age = (Date.now() - s.createdAt) / DAY, quiet = s.updatedAt ? (Date.now() - s.updatedAt) / DAY : age
      if (!s.updatedAt && age > 7) why.push("Hasn't used the portal yet")
      else if (quiet > 14) why.push(`No activity for ${Math.floor(quiet)} days`)
      if (age > 14 && (!s.lastReport || s.lastReport < lastWeek)) why.push(s.lastReport ? `Last weekly report was for the week ending ${week(s.lastReport)}` : "No weekly report yet")
      if (s.sessions < 12 && !next.some(c => c.s === s)) why.push("No call booked")
      if (why.length) out.push([s, why])
    }
    return out.sort((a, b) => b[1].length - a[1].length)
  }
  function today() {
    const now = new Date(), end = plus(now, 7).getTime(), k = key(), soon = upcoming().filter(c => c.at < end)
    const mine = cal.events.filter(e => !calls().some(c => c.id === e.ref) && onDay(e, k) && (e.allDay || e.end > Date.now()))
    const due = active().flatMap(s => rec(s.slug).payments.filter(p => !p.paid && p.due && p.due <= key(plus(now, 7))).map(p => [s, p])).sort((a, b) => a[1].due.localeCompare(b[1].due))
    const follow = docs.leads.data.items.filter(l => l.next && l.next <= k && !["Enrolled", "Not now"].includes(l.stage))
    const $ = page("today", "Today", `${now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}. Only you can open this page.`, `<button class="go" id="sc" ${active().length ? "" : "disabled"}>Schedule call</button>`, `${cal.error ? `<p class="er">${esc(cal.error)}</p>` : ""}
      ${box("Calls in the next 7 days", soon.map(c => callRow(c)).join(""), "No student calls booked.")}
      ${mine.length ? box("Also on your calendar today", mine.map(eventRow).join("")) : ""}
      ${box("Students to check on", attention().map(([s, why]) => `<div class="rs"><div><b><a href="#student/${esc(s.slug)}">${esc(s.profile.name)}</a></b><p class="mu sm">${why.map(esc).join(" · ")}</p></div><div class="row"><a class="b" href="#student/${esc(s.slug)}">Open</a></div></div>`).join(""), "Everyone is on track.")}
      ${box("Payments due", due.map(([s, p]) => payRow(p, s.slug).replace("<b>", `<b>${esc(s.profile.name)} · `)).join(""), "Nothing due in the next 7 days.")}
      ${box("Leads to follow up", follow.map(leadRow).join(""), "No follow-ups due.")}`)
    $("#sc").onclick = () => schedule($(".hd"), {}, today)
    wireCalls(today); wirePay(today); wireLeads(today)
  }
  const eventRow = e => `<div class="rs"><div><b>${esc(e.title)}</b><p class="mu sm">${e.allDay ? "All day" : `${fTime(new Date(e.start))} to ${fTime(new Date(e.end))}`}</p></div>${e.link ? `<div class="row"><a class="b" href="${esc(e.link)}" target="_blank" rel="noopener noreferrer">Open Zoom</a></div>` : ""}</div>`

  // ---- One student ----
  async function student(slug) {
    const s = students().find(x => x.slug === slug)
    if (!s) return void (location.hash = "students")
    loading()
    let state = null
    try { const r = await call("GET", "state", null, slug); if (r.status === 401) return expired(); state = r.body.state } catch { return failed("Can't reach the portal. Check your connection.", () => student(slug)) }
    if (location.hash !== "#student/" + slug) return
    const draw = () => {
      const r = rec(slug), p = s.profile, m = pay(slug), again = draw, next = upcoming(slug)
      const ses = template().sessions.map(x => { const st = state?.sessions?.[x.n] || {}, nt = state?.notes?.[x.n] || {}, filled = template().noteFields.filter(([k]) => String(nt[k] || "").trim()), booked = next.find(c => c.n === x.n)
        return `<div class="rs" data-n="${x.n}"><div><b>${x.n}. ${esc(p.sessions?.[x.n]?.title || x.title)}</b><p class="mu sm">${st.done ? `Done${st.date ? " · " + esc(st.date) : ""}` : booked ? when(booked) : st.date ? esc(st.date) : "Not booked"}</p>${filled.length ? `<details><summary>Session notes</summary>${filled.map(([k, l]) => `<h3>${esc(l)}</h3><p class="pre">${esc(nt[k])}</p>`).join("")}</details>` : ""}</div><div class="row">${st.done || booked ? "" : `<button data-do="book">Schedule</button>`}<button class="${st.done ? "t" : ""}" data-do="done">${st.done ? "Undo" : "Mark done"}</button></div></div>` }).join("")
      const $ = page("students", esc(p.name), `${p.agency ? esc(p.agency) : "Agency not added yet"}${p.city ? " · " + esc(p.city) : ""}`, `<div class="row"><a class="b go" href="/students/${esc(slug)}">Open portal</a><button id="ed">Edit</button><button id="cl">Copy link</button></div>`, `${stat([[`${s.sessions}/12`, "Calls used"], [`${s.lessons}/19`, "Lessons watched"], [ago(s.updatedAt), "Last active"], [week(s.lastReport), "Last weekly report"]])}
        <section class="rg" id="cs"><div class="sp"><h2>Next calls</h2><button id="sc">Schedule call</button></div><div class="cd">${next.map(c => callRow(c, false)).join("") || `<p class="mu nil">No calls booked.</p>`}</div></section>
        <section class="rg" id="nt"><h2>Private notes</h2><div class="cd"><form id="nf"><label>New note<small>Only you see these. They never show in the student's portal.</small><textarea name="t" rows="3"></textarea></label><div class="row" style="margin:12px 0 6px"><button>Save note</button><span class="er sm" role="status"></span></div></form>${[...r.notes].sort((a, b) => b.at - a.at).map(n => `<div class="rs" data-note="${esc(n.id)}"><div><p class="mu sm">${new Date(n.at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p><p class="pre">${esc(n.text)}</p></div><div class="row"><button class="t">Edit</button></div></div>`).join("")}</div></section>
        ${box("The 12 sessions", ses)}<p class="mu sm" style="margin-top:10px">The student sees which sessions are done, the dates and the session notes. Write session notes in <a href="/students/${esc(slug)}#notes">their portal</a>.</p>
        <section class="rg" id="py"><div class="sp"><h2>Payments</h2><div class="row"><button id="ap">Add payment</button><button class="t" id="tp">Set total price</button></div></div><div class="cd"><p class="mu nil">${m.total ? `${money(m.sum)} paid of ${money(m.total)} · ${m.owes ? money(m.owes) + " still owed" : "paid in full"}` : "No payments added yet."}</p>${r.payments.sort(byDue).map(x => payRow(x, slug)).join("")}</div></section>
        <section class="rg" id="ct"><div class="sp"><h2>Contact</h2><button id="ec">Edit contact</button></div><div class="cd"><p class="nil">${[r.email && `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`, r.phone && esc(r.phone)].filter(Boolean).join(" · ") || `<span class="mu">No email or phone yet. The email is used to invite them to calls.</span>`}</p></div></section>`)
      $("#ed").onclick = () => editStudent(s)
      $("#cl").onclick = e => copy(portalUrl(slug), e.target)
      $("#sc").onclick = () => schedule($("#cs .sp"), { slug }, reload)
      $("#ap").onclick = () => payForm($("#py .sp"), slug, null, again)
      $("#tp").onclick = () => totalForm($("#py .sp"), slug, again)
      $("#ec").onclick = () => sheet($("#ct .sp"), `${inp("email", "Email", r.email, `type="email"`)}${inp("phone", "Phone", r.phone, `type="tel"`)}`, "Save contact", async v => { if (v.email && !/^\S+@\S+\.\S+$/.test(v.email.trim())) need("Check the email address."); await save("student/" + slug, d => { d.email = v.email.trim(); d.phone = v.phone.trim() }) }, again)
      $("#nf").onsubmit = async e => { e.preventDefault(); const t = e.target.elements.t.value.trim(), b = $("#nf button"), er = $("#nf .er"); if (!t) return e.target.elements.t.focus(); b.disabled = true; try { await save("student/" + slug, d => { d.notes.push({ id: id(), at: Date.now(), text: t }) }); again(); $("#nt").scrollIntoView() } catch (x) { er.textContent = say(x); b.disabled = false } }
      app.querySelectorAll("[data-note]").forEach(el => { const n = r.notes.find(x => x.id === el.dataset.note); el.querySelector("button").onclick = () => sheet(el, `<label class="wide">Note<textarea name="t" rows="4">${esc(n.text)}</textarea></label>`, "Save note", async v => { if (!v.t.trim()) need("Write something, or remove the note."); await save("student/" + slug, d => { d.notes.find(x => x.id === n.id).text = v.t.trim() }) }, again, () => save("student/" + slug, d => { d.notes = d.notes.filter(x => x.id !== n.id) })) })
      app.querySelectorAll("[data-n]").forEach(el => el.querySelectorAll("[data-do]").forEach(b => { b.onclick = async () => {
        const n = Number(el.dataset.n)
        if (b.dataset.do === "book") return schedule(el, { slug, n }, reload)
        b.disabled = true
        try { state = await saveState(slug, st => { st.sessions[n] = { ...(st.sessions[n] || {}), done: !st.sessions[n]?.done } }); keep(again) } catch { b.disabled = false; b.textContent = "Try again" }
      } }))
      wireCalls(reload); wirePay(again)
    }
    const reload = () => student(slug)
    draw()
  }

  // ---- Calendar ----
  let month = null, picked = ""
  async function calendar(fetchFirst) {
    const now = new Date()
    month ||= new Date(now.getFullYear(), now.getMonth(), 1)
    picked ||= key()
    const first = plus(month, -month.getDay()), last = plus(first, 42)
    if (fetchFirst) { loading(); await loadMonth(first.getTime(), last.getTime()); if (location.hash !== "#calendar") return }
    const mine = calls(), other = cal.events.filter(e => !mine.some(c => c.id === e.ref))
    const on = k => { const a = local(k).getTime(), b = plus(local(k), 1).getTime(); return [mine.filter(c => c.at >= a && c.at < b), other.filter(e => onDay(e, k))] }
    const cells = Array.from({ length: 42 }, (_, i) => { const d = plus(first, i), k = key(d), [c, e] = on(k), all = [...c.map(x => [x.at, `${esc(x.s.profile.first)}, ${title(x.n)}`, 1]), ...e.map(x => [x.allDay ? 0 : x.start, esc(x.title), 0])].sort((a, b) => a[0] - b[0])
      return `<button data-k="${k}" class="${d.getMonth() === month.getMonth() ? "" : "dim"} ${k === key() ? "now" : ""}" aria-pressed="${k === picked}" aria-label="${fDay(d)}, ${all.length} event${all.length === 1 ? "" : "s"}"><b>${d.getDate()}</b>${all.slice(0, 3).map(([t, l, mine]) => `<span class="${mine ? "p2p" : ""}">${t ? fTime(new Date(t)).replace(":00", "") + " " : ""}${l}</span>`).join("")}${all.length > 3 ? `<i>+${all.length - 3}</i>` : ""}</button>` }).join("")
    const [dc, de] = on(picked), linked = docs.settings.data.hasCalendar
    const $ = page("calendar", "Calendar", linked ? "Your Google Calendar and student calls together." : "Student calls you schedule here. Connect your Google Calendar to see everything together.", `<div class="row"><button id="st">Calendar setup</button><button class="go" id="sc" ${active().length ? "" : "disabled"}>Schedule call</button></div>`, `${cal.error ? `<p class="er" style="margin-bottom:16px">${esc(cal.error)}</p>` : ""}
      <div class="sp mb"><h2>${month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2><div class="row"><button data-m="-1" aria-label="Previous month">←</button><button data-m="0">Today</button><button data-m="1" aria-label="Next month">→</button></div></div>
      <div class="cal"><div class="wd">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => `<span>${d}</span>`).join("")}</div><div class="gr">${cells}</div></div>
      ${box(fDay(local(picked)), dc.map(c => callRow(c)).join("") + de.map(eventRow).join(""), "Nothing on this day.")}
      ${box("Upcoming student calls", upcoming().map(c => callRow(c)).join(""), "No calls booked.")}`)
    app.querySelectorAll("[data-k]").forEach(b => { b.onclick = () => { picked = b.dataset.k; keep(calendar); app.querySelector(`[data-k="${picked}"]`)?.focus({ preventScroll: true }) } })
    app.querySelectorAll("[data-m]").forEach(b => { b.onclick = () => { const n = Number(b.dataset.m); month = n ? new Date(month.getFullYear(), month.getMonth() + n, 1) : null; picked = n ? key(new Date(month.getFullYear(), month.getMonth(), 1)) : ""; calendar(true) } })
    $("#sc").onclick = () => schedule($(".hd"), { date: picked >= key() ? picked : "" }, calendar)
    $("#st").onclick = () => setup($(".hd"))
    wireCalls(calendar)
  }
  function setup(at) {
    const s = docs.settings.data
    const f = sheet(at, `<label class="wide">Google Calendar private link<small>${s.hasCalendar ? "Connected. Paste a new link only to replace it." : "On a computer, open Google Calendar, then Settings, then your calendar's name on the left, then Integrate calendar. Copy the \"Secret address in iCal format\"."} The HQ can only read your calendar with it.</small><input name="ical" type="password" autocomplete="off" placeholder="${s.hasCalendar ? "Connected" : "https://calendar.google.com/calendar/ical/…/basic.ics"}"></label>
      <label class="wide">Your Zoom meeting link<small>Used for every call unless you add a different link to that call.</small><input name="zoom" value="${esc(s.zoom)}" inputmode="url" placeholder="https://zoom.us/j/…" autocomplete="off"></label>${s.hasCalendar ? `<label class="wide ck"><input type="checkbox" name="removeCalendar"> Disconnect Google Calendar</label>` : ""}`, "Save", async v => {
      try { await save("settings", d => { delete d.hasCalendar; d.ical = v.ical.trim(); d.zoom = v.zoom.trim(); d.removeCalendar = v.removeCalendar === "on" }) } catch (e) {
        if (e.code === "bad_calendar_link") need("That isn't the private calendar link. It starts with https://calendar.google.com/calendar/ical/ and ends with basic.ics.")
        if (e.code === "bad_zoom_link") need("The Zoom link should start with https://")
        if (e.code === "calendar_unreadable") need("Google didn't open that link. Copy it again from Google Calendar settings.")
        throw e
      }
    }, () => calendar(true))
    return f
  }

  // ---- Routing ----
  async function show(tab) {
    if (!docs) {
      loading()
      try { if (!(await load())) return } catch { return failed("Your HQ didn't load. Check your connection.", () => show(tab)) }
      await loadNear()
    }
    if (tab.startsWith("student/")) return student(tab.slice(8))
    if (tab === "calendar") return calendar(true)
    ;({ today, payments, leads })[tab]()
  }
  return { show, forget: () => { docs = near = null; cal = { connected: false, events: [], error: "" }; month = null; picked = "" } }
}
