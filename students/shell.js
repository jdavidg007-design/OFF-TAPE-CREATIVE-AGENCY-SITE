// Page shell for the student portals: sign-in, the admin's student list and form, and opening a portal.
(() => {
  const DEMO = window.P2P_DEMO || null
  const app = document.getElementById("app")
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
  const KEY = "p2ps-token"
  const mem = {}
  const ss = { get: k => { try { return sessionStorage.getItem(k) } catch { return mem[k] || null } }, set: (k, v) => { mem[k] = v; try { sessionStorage.setItem(k, v) } catch {} }, del: k => { delete mem[k]; try { sessionStorage.removeItem(k) } catch {} } }
  const rawFetch = (path, opts = {}) => DEMO ? DEMO.fetch(path, opts) : fetch(path, opts)
  async function request(path, opts = {}) {
    const token = auth.get()
    const r = await rawFetch(path, { ...opts, headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}), ...(opts.headers || {}) } })
    let body = null
    try { body = await r.json() } catch {}
    return { status: r.status, body }
  }
  const call = (method, action, body, slug, query) => request(`/api/students/${action}${slug ? "?student=" + encodeURIComponent(slug) : query ? "?" + query : ""}`, { method, ...(body ? { body: JSON.stringify(body) } : {}) })
  const slugInUrl = () => DEMO ? "" : (/^\/students\/([a-z0-9-]+)\/?$/.exec(location.pathname) || [])[1] || ""
  // Students stay signed in on their own device for 30 days, per portal. The admin sign-in ends with the browser tab.
  const auth = {
    get: () => { const s = slugInUrl(); let v = ss.get(KEY); if (!v && s) try { v = localStorage.getItem(KEY + ":" + s) } catch {} return v || null },
    set: (token, role) => { const s = slugInUrl(); if (role === "student" && s) { ss.del(KEY); try { return localStorage.setItem(KEY + ":" + s, token) } catch {} } ss.set(KEY, token) },
    del: () => { ss.del(KEY); const s = slugInUrl(); if (s) try { localStorage.removeItem(KEY + ":" + s) } catch {} },
  }
  const HQ = "/p2phq"
  const atHQ = () => !!DEMO || /^\/p2phq\/?$/.test(location.pathname)
  const portalUrl = slug => (DEMO ? "https://off-tape.com" : location.origin) + "/students/" + slug
  const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)
  const clearHash = () => { try { history.replaceState(null, "", location.pathname) } catch { location.hash = "" } }
  const short = n => n < 1000 ? String(n) : (n / 1000).toFixed(n % 1000 >= 50 && n < 100000 ? 1 : 0).replace(/\.0$/, "") + "K"
  const money = n => "$" + Number(n || 0).toLocaleString("en-US")

  // ---- Template + profile = one student's portal content ----
  function info(t, slug, p) {
    const d = t.defaults, start = p.followersStart ?? 0
    const i = { ...t.terms, slug, first: p.first, name: p.name, agency: p.agency || "the agency", city: p.city || "your city", role: p.role || d.role, platform: p.platform || d.platform,
      firstVideo: p.firstVideo || d.firstVideo, followersStart: start, followersTarget: p.followersTarget || Math.max(10000, start * 2), previousDeal: p.previousDeal ?? 0, deal1: p.deal1 || d.deal1, deal2: p.deal2 || d.deal2 }
    return i
  }
  function filler(i, markets) {
    const v = { ...i, deal1: money(i.deal1), deal2: money(i.deal2), followersTarget: i.followersTarget.toLocaleString("en-US") }
    const text = s => s.replace(/\{(agency|first)\}'s/g, (_, k) => v[k] + (/s$/i.test(v[k]) ? "'" : "'s")).replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m)
    const fill = x => x === "{markets}" ? markets.map(m => m.replace(/\.?$/, ".")) : typeof x === "string" ? text(x) : Array.isArray(x) ? x.map(fill) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, fill(y)])) : x
    return fill
  }
  function compose(template, slug, p) {
    const i = info(template, slug, p), d = template.defaults
    const fill = filler(i, p.markets || d.markets), t = fill(template)
    for (const s of t.sessions) {
      const o = p.sessions?.[s.n]
      if (!o) continue
      for (const k of ["title", "objective", "outcome", "topics", "live"]) if (o[k]) s[k] = o[k]
      // Checkmarks are stored by assignment id, so an edited line keeps the id of the line it replaces.
      if (o.assignments) s.assignments = o.assignments.map((x, n) => ({ id: s.assignments[n]?.id || `s${s.n}-a${n + 1}`, t: x }))
    }
    Object.assign(i, { tagline: p.tagline || t.defaults.tagline, vision: [0, 1, 2].map(n => p.vision?.[n] || t.defaults.vision[n]), mission: p.mission || t.defaults.mission })
    t.priorities = p.priorities || t.defaults.priorities
    t.brand.goal = p.brandGoal || t.defaults.brandGoal
    t.brand.posting = p.posting || t.defaults.posting
    return { info: i, template: t }
  }

  // ---- Screens ----
  let unmount = null
  function screen(html) {
    if (unmount) { unmount(); unmount = null }
    app.className = "sh"; app.innerHTML = html
    window.scrollTo(0, 0)
    const on = app.querySelector(".tabs [aria-current]"); if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 60
    return s => app.querySelector(s)
  }
  const brand = `<span class="mk">OFF-TAPE <i>|</i> Passion to Profit</span>`
  const loading = () => screen(`<div class="lg"><p class="mk mu">Loading…</p></div>`)
  const failed = (msg, retry) => { const $ = screen(`<div class="lg"><div><h1>Not loaded</h1><p class="mu">${esc(msg)}</p><form><button class="go">Try again</button></form></div></div>`); $("form").onsubmit = e => { e.preventDefault(); retry() } }

  function login(note = "") {
    const slug = slugInUrl()
    if (!slug) document.title = "OFF-TAPE P2P HQ"
    const $ = screen(`<div class="lg"><div>${brand}<h1>${slug ? "Roadmap to <em>success</em>" : "OFF-TAPE P2P <em>HQ</em>"}</h1><p class="mu">${slug ? "This page is private. Sign in with your password." : "Private to David. Students, please use the personal link David sent you."}</p>
      <form><input id="pw" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="${slug ? "Password" : "Admin password"}" aria-label="${slug ? "Password" : "Admin password"}" required><button class="go">${slug ? "Open roadmap" : "Open HQ"}</button><button type="button" class="t" id="sh">Show password</button><p class="er sm" role="status">${esc(note)}</p></form></div></div>`)
    $("#sh").onclick = e => { const i = $("#pw"), hid = i.type === "password"; i.type = hid ? "text" : "password"; e.target.textContent = hid ? "Hide password" : "Show password"; i.focus() }
    $("form").onsubmit = async e => {
      e.preventDefault()
      const b = $("button"), er = $(".er")
      b.disabled = true; er.textContent = ""
      try {
        const r = await call("POST", "login", { student: slug, password: $("#pw").value.trim() })
        if (r.status === 200) { auth.set(r.body.token, r.body.role); return start() }
        er.textContent = r.status === 401 ? "That password is not right. Check it and try again." : r.status === 429 ? "Too many tries. Wait a minute, then try again." : "Sign-in isn't working right now. Try again in a minute."
      } catch { er.textContent = "Can't reach the portal. Check your connection and try again." }
      b.disabled = false
    }
  }
  const signOut = () => { lib = null; cache = null; hq.forget(); auth.del(); clearHash(); DEMO ? DEMO.signOut(start) : login() }

  async function open(slug, back) {
    loading()
    let r
    try { r = await call("GET", "student", null, slug) } catch { return failed("Can't reach the portal. Check your connection.", () => open(slug, back)) }
    if (r.status === 401) { auth.del(); return login() }
    if (r.status !== 200) return failed(r.status === 404 ? "This student portal doesn't exist yet, or the master template hasn't been loaded." : "Something went wrong opening this portal.", () => open(slug, back))
    const { info: i, template } = compose(r.body.template, slug, r.body.profile)
    document.title = `${i.name} · Roadmap to Success | OFF-TAPE`
    app.className = ""; app.innerHTML = ""
    const el = app.appendChild(document.createElement("div"))
    unmount = window.P2P_MOUNT({ el, role: r.body.role, info: i, template, profile: r.body.profile, short,
      api: { token: () => auth.get(), request, fetch: rawFetch, signOut, confirm: m => window.confirm(m), expired: () => setTimeout(() => { auth.del(); login("You were signed out. Sign in again; unsaved changes are kept on this device.") }), toList: () => { clearHash(); back ? back() : location.assign(HQ + "#student/" + slug) } } })
  }

  // ---- Admin: list ----
  let cache = null
  async function list() {
    document.title = "OFF-TAPE P2P HQ"
    loading()
    let r, t
    try { [r, t] = await Promise.all([call("GET", "list"), call("GET", "template")]) } catch { return failed("Can't reach the portal. Check your connection.", list) }
    if (r.status === 401) { auth.del(); return login() }
    if (r.status !== 200) return failed("Your students didn't load.", list)
    hq.forget()
    cache = { at: Date.now(), students: r.body.students.sort((a, b) => b.createdAt - a.createdAt), template: t.body?.template }
    if (!cache.template) return setup()
    route()
  }
  // Each HQ tab has its own address (#today, #calendar, ...), so links, Back and refresh work.
  const TABS = [["today", "Today"], ["students", "Students"], ["calendar", "Calendar"], ["payments", "Payments"], ["leads", "Leads"], ["resources", "Resources"]]
  function route() {
    const h = location.hash.slice(1), tab = /^student\/[a-z0-9-]+$/.test(h) || TABS.some(([k]) => k === h) ? h : "today"
    document.title = `${TABS.find(([k]) => k === tab)?.[1] || "Student"} | OFF-TAPE P2P HQ`
    tab === "resources" ? resources() : tab === "students" ? draw(false) : hq.show(tab)
  }
  const at = tab => { try { history.replaceState(null, "", "#" + tab) } catch {} }
  window.addEventListener("hashchange", () => { if (!atHQ() || unmount || !cache?.template || !auth.get()) return; Date.now() - cache.at > 3e5 ? list() : route() })
  const ago = ms => { if (!ms) return "Not started"; const d = Math.floor((Date.now() - ms) / 864e5); return d < 1 ? "Today" : d === 1 ? "Yesterday" : d + " days ago" }
  const week = k => { if (!k) return "None yet"; const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) }
  const header = (right = "") => `<div class="top">${brand}<div class="row">${right}</div></div>${DEMO ? `<div class="demo">${DEMO.note}</div>` : ""}`

  const tabs = on => `<nav class="tabs" aria-label="HQ">${TABS.map(([k, l]) => `<a href="#${k}" ${k === on ? `aria-current="page"` : ""}>${l}</a>`).join("")}</nav>`
  const hq = window.P2P_HQ({ app, esc, call, screen, header, tabs, loading, failed, copy, money, ago, week, signOut, portalUrl, students: () => cache.students, template: () => cache.template,
    expired: () => { auth.del(); login("You were signed out. Sign in again.") }, editStudent: s => form(s), newStudent: name => form(null, name) })

  // ---- Admin: resources ----
  // The starter list comes from the template's own links; it is saved as David's list on the first edit.
  function starter(T) {
    const out = [], add = (group, title, url, note = "") => url && out.push({ id: "r" + (out.length + 1), group, title, url, note })
    const v = T.links?.vault?.replace(/\/$/, ""), c = T.links?.program
    if (v) {
      add("The Vault", "The Vault", v, "The full library. It asks for the community passcode.")
      for (const [id, t, n] of [["setup", "Business Setup", "Entity, money and paperwork"], ["foundations", "Agency Foundations", "Niche, offer and pricing"], ["acquisition", "Client Acquisition", "Outreach, discovery calls, pitch deck, packages and sales scripts"], ["onboarding", "Client Onboarding", "Workflow, starter doc, agreement and questionnaire"], ["delivery", "Project Delivery", "Invoice, preproduction, shoot prep, post and final delivery"], ["retention", "Offboarding & Retention", "Referrals, testimonials and retainers"], ["team", "Building a Team", "When to hire, finding talent and the contractor agreement"], ["ai", "AI for Creators", "Scripting, planning and shooting with AI"], ["templates", "Templates & Tools", "Working documents to copy and send"], ["downloads", "Downloads", "Editable contracts, checklists, trackers and scripts"]]) add("The Vault", t, v + "/#" + id, n)
      for (const [id, t] of [["pricing-calculator", "Pricing calculator"], ["lead-tracker", "Lead tracker"], ["proposal-template", "Proposal template"], ["agreement", "Client agreement"], ["contractor-agreement", "Contractor agreement"], ["onboarding-questionnaire", "Client onboarding questionnaire"], ["discovery-script", "Discovery call script"], ["email-scripts", "Email scripts"], ["sales-scripts", "Sales scripts"], ["shot-list", "Shot list"], ["call-sheet", "Call sheet"], ["content-plan", "Content plan"]]) add("Tools and templates", t, v + "/#read/" + id)
    }
    if (c) {
      add("Course", "Passion to Profit course", c, "Where students watch the lessons")
      for (const m of T.program) add("Course", `Module ${m.n}: ${m.title}`, c, m.lessons.join(", "))
    }
    return out
  }
  let lib = null
  async function resources() {
    if (!lib) {
      loading()
      let r
      try { r = await call("GET", "resources") } catch { return failed("Can't reach the portal. Check your connection.", resources) }
      if (r.status === 401) { auth.del(); return login() }
      if (r.status !== 200) return failed("Your resources didn't load.", resources)
      lib = r.body.items || starter(cache.template)
    }
    const $ = screen(`<div class="in">${header(`<button class="t" id="so">Sign out</button>`)}${tabs("resources")}
      <div class="hd"><div><h1>Resources</h1><p class="mu">Everything you teach with, in one place. Only you see this page; copy a link to send it to a student.</p></div><button class="go" id="ad">Add resource</button></div>
      <input id="q" type="search" placeholder="Search resources" aria-label="Search resources" autocomplete="off"><div id="ls"></div></div>`)
    $("#so").onclick = signOut
    const save = async items => {
      const r = await call("PUT", "resources", { items })
      if (r.status === 401) throw new Error("You were signed out. Open this page in a new tab, sign in, then save again.")
      if (r.status !== 200) throw new Error("That didn't save. Try again.")
      lib = r.body.items
    }
    const show = () => {
      const q = $("#q").value.trim().toLowerCase().split(/\s+/).filter(Boolean)
      const hit = lib.filter(x => q.every(w => `${x.title} ${x.note} ${x.group}`.toLowerCase().includes(w)))
      $("#ls").innerHTML = [...new Set(hit.map(x => x.group))].map(g => `<section class="rg"><h2>${esc(g)}</h2><div class="cd">${hit.filter(x => x.group === g).map(x => `<div class="rs" data-r="${esc(x.id)}"><div><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>${x.note ? `<p class="mu sm">${esc(x.note)}</p>` : ""}</div><div class="row"><button data-c>Copy link</button><button class="t" data-e aria-label="Edit ${esc(x.title)}">Edit</button></div></div>`).join("")}</div></section>`).join("") || `<div class="cd rg"><h2>${lib.length ? "Nothing found" : "No resources yet"}</h2><p class="mu" style="margin-top:10px">${lib.length ? "Try another word." : "Add your first link."}</p></div>`
    }
    const edit = (x, at) => {
      app.querySelector(".re")?.remove()
      const f = document.createElement("form"); f.className = "cd re"; f.noValidate = true
      f.innerHTML = `<label>Name<input name="title" value="${esc(x?.title)}" autocomplete="off"></label><label>Link<input name="url" value="${esc(x?.url)}" inputmode="url" autocapitalize="off" placeholder="https://" autocomplete="off"></label><label>Section<input name="group" value="${esc(x?.group)}" list="gs" autocomplete="off"></label><datalist id="gs">${[...new Set(lib.map(y => y.group))].map(g => `<option value="${esc(g)}">`).join("")}</datalist><label>Note (optional)<input name="note" value="${esc(x?.note)}" autocomplete="off"></label><div class="row"><button class="go">${x ? "Save" : "Add"}</button><button type="button" class="t" data-x>Cancel</button>${x ? `<button type="button" class="t" data-d>Remove</button>` : ""}<span class="er sm" role="status"></span></div>`
      at.after(f)
      const er = f.querySelector(".er"), run = async (b, items) => { b.disabled = true; er.textContent = ""; try { await save(items); f.remove(); show() } catch (e) { er.textContent = /\.$/.test(e.message) ? e.message : "Can't reach the portal. Try again."; b.disabled = false } }
      f.querySelector("[data-x]").onclick = () => f.remove()
      const d = f.querySelector("[data-d]")
      if (d) d.onclick = () => { if (d.dataset.sure) return run(d, lib.filter(y => y.id !== x.id)); d.dataset.sure = 1; d.textContent = "Press again to remove" }
      f.onsubmit = e => {
        e.preventDefault()
        const v = Object.fromEntries(["title", "url", "group", "note"].map(k => [k, f.elements[k].value.trim()]))
        if (!v.title) { er.textContent = "Add a name."; return f.elements.title.focus() }
        if (v.url && !/^[a-z][a-z0-9+.-]*:/i.test(v.url)) v.url = "https://" + v.url
        if (!/^https?:\/\/[^\s/]+\.\S+$/i.test(v.url)) { er.textContent = "Add a full web link, such as https://example.com."; return f.elements.url.focus() }
        v.group ||= "Other"
        run(f.querySelector(".go"), x ? lib.map(y => y.id === x.id ? { ...y, ...v } : y) : [...lib, { id: "u" + Date.now().toString(36), ...v }])
      }
      f.elements.title.focus()
    }
    $("#q").oninput = show
    $("#ad").onclick = () => edit(null, $(".hd"))
    $("#ls").onclick = e => { const row = e.target.closest("[data-r]"), b = e.target.closest("button"); if (!row || !b) return; const x = lib.find(y => y.id === row.dataset.r); "c" in b.dataset ? copy(x.url, b) : "e" in b.dataset && edit(x, row) }
    show()
  }

  function draw(archived) {
    at("students")
    const all = cache.students, shown = all.filter(s => s.archived === archived), nArch = all.filter(s => s.archived).length
    const $ = screen(`<div class="in">${header(`<button class="t" data-a="template">Master template</button><button class="t" data-a="out">Sign out</button>`)}${tabs("students")}
      <div class="hd"><div><h1>${archived ? "Archived" : "Students"}</h1><p class="mu">${archived ? "Archived students can't sign in. Their progress is kept." : "Manage every student and create new portals here."}</p></div><button class="go" data-a="new">New student</button></div>
      ${archived || !shown.length ? "" : `<div class="cd pr hq">${[[shown.length, shown.length === 1 ? "Active student" : "Active students"], [shown.reduce((n, s) => n + s.sessions, 0), "Sessions completed"], [shown.filter(s => !s.updatedAt).length, "Not started yet"], [shown.filter(s => s.updatedAt && Date.now() - s.updatedAt > 14 * 864e5).length, "Quiet for 2+ weeks"]].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>`}
      ${shown.map(s => { const p = s.profile; return `<article class="cd st" data-s="${esc(s.slug)}"><div><h2>${s.archived ? esc(p.name) : `<a href="#student/${esc(s.slug)}">${esc(p.name)}</a>`}</h2><p class="ag">${p.agency ? esc(p.agency) : "Agency not added yet"}${p.city ? " · " + esc(p.city) : ""}</p></div>
        <div class="row">${s.archived ? `<button data-a="restore">Restore</button>` : `<a class="b go" href="#student/${esc(s.slug)}">View</a><button data-a="open">Open portal</button><button data-a="edit">Edit</button><button data-a="link">Copy link</button><button class="t" data-a="more" aria-expanded="false">More</button>`}</div>
        <div class="pr"><div><b>${s.sessions}/12</b><span>Sessions done</span><div class="pb"><i style="width:${s.sessions / 12 * 100}%"></i></div></div><div><b>${s.lessons}/19</b><span>Lessons watched</span><div class="pb"><i style="width:${s.lessons / 19 * 100}%"></i></div></div><div><b>${ago(s.updatedAt)}</b><span>Last update</span></div><div><b>${week(s.lastReport)}</b><span>Last weekly report</span></div></div></article>` }).join("") || `<div class="cd"><h2>${archived ? "Nobody archived" : "No students yet"}</h2><p class="mu" style="margin-top:10px">${archived ? "Students you archive show up here." : "Add your first student. It takes a name and whatever you want to personalize."}</p></div>`}
      ${nArch || archived ? `<button class="t" data-a="arch">${archived ? "Back to students" : `Archived (${nArch})`}</button>` : ""}</div>`)
    app.querySelector(".in").onclick = async e => {
      const b = e.target.closest("button[data-a]"); if (!b) return
      const card = b.closest("[data-s]"), slug = card?.dataset.s, a = b.dataset.a, s = all.find(x => x.slug === slug)
      const ask = (msg, yes, run) => { card.querySelector(".ask")?.remove(); const d = document.createElement("div"); d.className = "ask"; d.innerHTML = `<span>${msg}</span><button class="go">${yes}</button><button class="t">Cancel</button>`; card.append(d); const [y, n] = d.querySelectorAll("button"); n.onclick = ev => { ev.stopPropagation(); d.remove() }; y.onclick = async ev => { ev.stopPropagation(); y.disabled = true; try { await run() } catch { d.firstChild.textContent = "That didn't save. Try again."; y.disabled = false } } }
      const patch = async body => { const r = await call("PATCH", "student", body, slug); if (r.status !== 200) throw new Error("save"); return r.body }
      if (a === "new") form(null)
      else if (a === "out") signOut()
      else if (a === "template") setup(true)
      else if (a === "arch") draw(!archived)
      else if (a === "open") DEMO ? open(slug, list) : location.assign("/students/" + slug)
      else if (a === "edit") form(s)
      else if (a === "link") copy(portalUrl(slug), b)
      else if (a === "restore") { b.disabled = true; try { await patch({ archived: false }); list() } catch { b.disabled = false; b.textContent = "Try again" } }
      else if (a === "more") { const m = card.querySelector(".mo"); if (m) return m.remove(); const d = document.createElement("div"); d.className = "ask mo"; d.innerHTML = `<button data-a="pw">Change password</button><button data-a="off">Archive</button>`; card.append(d) }
      else if (a === "pw") {
        ask(`Choose a password for ${esc(s.profile.first)}, or leave it blank for an easy one. The old one stops working.`, "Save password", async () => {
          const r = await call("PATCH", "student", { newPassword: true, password: card.querySelector(".npw").value }, slug)
          if (r.status === 400) { card.querySelector(".ask span").textContent = BADPW; card.querySelector(".ask .go").disabled = false; return }
          if (r.status !== 200) throw new Error("save")
          ready(s.profile, slug, r.body.password, false)
        })
        const i = document.createElement("input"); i.className = "npw"; i.autocomplete = "off"; i.autocapitalize = "off"; i.spellcheck = false; i.placeholder = "New password"; i.setAttribute("aria-label", "New password")
        card.querySelector(".ask span").after(i); i.onkeydown = ev => { if (ev.key === "Enter") card.querySelector(".ask .go").click() }; i.focus()
      }
      else if (a === "off") ask(`Archive ${esc(s.profile.first)}? They can't sign in until you restore them.`, "Archive", async () => { await patch({ archived: true }); list() })
    }
  }
  async function copy(text, b) {
    const was = b.textContent
    try { await navigator.clipboard.writeText(text); b.textContent = "Copied" } catch { const t = document.createElement("textarea"); t.readOnly = true; t.value = text; t.setAttribute("aria-label", "Copy this text"); b.closest(".cd").append(t); t.select(); return }
    setTimeout(() => { b.textContent = was }, 1600)
  }

  // ---- Admin: master template ----
  function setup(manage) {
    const $ = screen(`<div class="in">${header(manage ? `<button class="t" id="bk">Back to HQ</button>` : "")}<div class="hd"><div><h1>Master template</h1><p class="mu">${manage ? "The standard roadmap behind every portal. Loading a new file updates all students; their progress and personal details stay." : "One-time setup: load the setup file this portal came with. Any students inside it are added in the same step."}</p></div></div>
      <div class="cd"><label>Setup or template file<small>It is stored privately, not on the public site. Students who already have a portal are left as they are.</small><input id="tf" type="file" accept=".json,application/json"></label><p class="sm er" role="status" style="margin-top:12px"></p>${manage ? `<div class="row" style="margin-top:8px"><button id="cp">Copy current template</button></div>` : ""}</div></div>`)
    if (manage) { $("#bk").onclick = () => draw(false); $("#cp").onclick = e => copy(JSON.stringify(cache.template, null, 1), e.target) }
    $("#tf").onchange = async e => {
      const er = $(".er")
      try {
        const data = JSON.parse(await e.target.files[0].text())
        const r = await call("PUT", "template", { template: data.template || data })
        if (r.status !== 200) throw new Error("bad")
        if (Array.isArray(data.students) && data.students.length) { er.textContent = "Adding students…"; return addAll(data.students) }
        list()
      } catch { er.textContent = "That file didn't load. Choose the setup or template file and try again." }
    }
  }

  const BADPW = "Use at least 6 characters, and not your own admin password."

  // ---- Admin: new / edit student ----
  function form(s, name) {
    const T = cache.template, p = s?.profile || {}, d = T.defaults
    const preview = () => { const q = read(false); return filler(info(T, "x", { ...q, first: q.first || "the student", name: q.name || "", agency: q.agency || "the agency" }), q.markets || d.markets) }
    const val = v => Array.isArray(v) ? v.join("\n") : v ?? ""
    const inp = (id, label, hint = "", o = {}) => `<label class="${o.wide ? "wide" : ""}">${label}${hint ? `<small>${hint}</small>` : ""}${o.area ? `<textarea id="${id}" rows="${o.area}" ${o.ph ? `data-ph="${o.ph}"` : ""}>${esc(val(o.v ?? p[id]))}</textarea>` : `<input id="${id}" value="${esc(val(o.v ?? p[id]))}" ${o.num ? `inputmode="numeric"` : ""} ${o.req ? "required" : ""} ${o.ph ? `data-ph="${o.ph}"` : ""} autocomplete="off">`}</label>`
    const $ = screen(`<div class="in">${header(`<button class="t" id="bk">Back to HQ</button>`)}<div class="hd"><div><h1>${s ? "Edit " + esc(p.first) : "New student"}</h1><p class="mu">Only the two names are required. Anything left blank uses the standard text shown in grey.</p></div></div>
      <form class="f" novalidate>
      <fieldset><h2 class="wide">Student</h2>${inp("name", "Full name", "", { req: 1 })}${inp("first", "Name you call them", "Used throughout the portal", { req: 1 })}${inp("agency", "Agency or business name", "You can add this later")}${inp("city", "City")}${inp("role", "Title they're building toward", "", { ph: "role" })}${s ? `<label>Portal link<small>Stays the same so the student's link keeps working</small><input id="slug" value="${esc(portalUrl(s.slug))}" readonly></label>` : inp("slug", "Portal link", "off-tape.com/students/…") + inp("password", "Their password", "At least 6 characters. Leave blank and you get an easy one", { v: "" })}</fieldset>
      <fieldset><h2 class="wide">Numbers and targets</h2>${inp("previousDeal", "Highest deal so far ($)", "", { num: 1 })}${inp("platform", "Main platform", "", { ph: "platform" })}${inp("deal1", "First deal target ($)", "Month 1", { num: 1, ph: "deal1" })}${inp("deal2", "Second deal target ($)", "Month 2", { num: 1, ph: "deal2" })}${inp("followersStart", "Followers today", "", { num: 1 })}${inp("followersTarget", "Follower goal", "Blank doubles today's count, 10,000 minimum", { num: 1 })}</fieldset>
      <fieldset><h2 class="wide">Vision and brand</h2>${inp("tagline", "Welcome line", "", { wide: 1, area: 2, ph: "tagline" })}${[0, 1, 2].map(n => `<label class="wide">${["Where they want to be", "How their role changes", "Why they're ready"][n]}<textarea id="vision${n}" rows="3" data-ph="vision.${n}">${esc(p.vision?.[n] || "")}</textarea></label>`).join("")}${inp("mission", "Mission statement", "The student can write or edit this in the portal", { wide: 1, area: 4 })}${inp("brandGoal", "Personal brand goal", "", { wide: 1, area: 2, ph: "brandGoal" })}${inp("firstVideo", "Footage for the first BTS vs. Results video", "For example: Wynwood car shoot", { wide: 1, ph: "firstVideo" })}${inp("markets", "Target markets", "One per line", { area: 4, ph: "markets" })}${inp("priorities", "Starting priorities", s ? "One per line. After the portal has been used, edit these inside the portal" : "One per line", { area: 4, ph: "priorities" })}</fieldset>
      <fieldset><h2 class="wide">Onboarding notes</h2>${inp("onboarding", "Notes from the onboarding call", "Start a line with # to begin a new section. The student can read these.", { wide: 1, area: 10 })}</fieldset>
      <fieldset id="ses"><div class="wide"><h2>The 12 sessions</h2><p class="mu sm" style="margin-top:8px">Open a session to change it for this student only. Untouched sessions follow the master template.</p></div></fieldset>
      <div class="bar2"><button class="go" type="submit">${s ? "Save changes" : "Create portal"}</button><button type="button" class="t" id="cx">Cancel</button><span class="er sm" role="status"></span></div></form></div>`)
    const ph = () => { const f = preview(); app.querySelectorAll("[data-ph]").forEach(el => { const v = f(el.dataset.ph.split(".").reduce((o, k) => o[k], d)); el.placeholder = val(v) }) }
    const num = id => { const v = $("#" + id).value.replace(/[$,\s]/g, ""); if (!v) return undefined; const m = /^(\d+(?:\.\d+)?)(k?)$/i.exec(v); return m ? Math.round(m[1] * (m[2] ? 1000 : 1)) : NaN }
    const ls = v => v.split("\n").map(x => x.trim()).filter(Boolean)
    const edits = { ...(p.sessions || {}) }
    function read(full = true) {
      const q = {}
      for (const k of ["first", "name", "agency", "city", "role", "platform", "firstVideo", "tagline", "mission", "brandGoal", "onboarding"]) { const v = $("#" + k)?.value.trim(); if (v) q[k] = v }
      for (const k of ["previousDeal", "deal1", "deal2", "followersStart", "followersTarget"]) { const v = num(k); if (v !== undefined && (full || !Number.isNaN(v))) q[k] = v }
      for (const k of ["markets", "priorities"]) { const v = ls($("#" + k).value); if (v.length) q[k] = v }
      const vis = [0, 1, 2].map(n => $("#vision" + n).value.trim())
      if (vis.some(Boolean)) { const f = full ? preview() : x => x; q.vision = vis.map((v, n) => v || f(d.vision[n])) }
      if (p.posting) q.posting = p.posting
      return q
    }
    // Sessions: filled in when opened; only what differs from the template is saved.
    const FIELDS = [["title", "Title"], ["objective", "Objective"], ["topics", "Topics, one per line"], ["assignments", "Assignments, one per line"], ["live", "Live work on the call, one per line"], ["outcome", "Expected outcome"]]
    const std = n => { const x = preview()(T.sessions[n - 1]); return { ...x, assignments: x.assignments.map(a => a.t) } }
    const bases = {}
    T.sessions.forEach(x => {
      const el = document.createElement("details"); el.className = "se"
      el.innerHTML = `<summary><span>Session ${x.n}: ${esc(edits[x.n]?.title || x.title)}${edits[x.n] ? ` <span class="mu sm">Customized</span>` : ""}</span></summary><div class="g"></div>`
      el.ontoggle = () => {
        if (!el.open || bases[x.n]) return
        const b = bases[x.n] = std(x.n)
        el.querySelector(".g").innerHTML = FIELDS.map(([k, l]) => `<label>${l}<textarea id="s${x.n}-${k}" rows="${Array.isArray(b[k]) ? 7 : 2}">${esc(val(edits[x.n]?.[k] ?? b[k]))}</textarea></label>`).join("")
      }
      $("#ses").append(el)
    })
    const readSessions = () => {
      const out = { ...edits }
      for (const [n, b] of Object.entries(bases)) {
        const o = {}
        for (const [k] of FIELDS) { const raw = $(`#s${n}-${k}`).value, list = Array.isArray(b[k]), v = list ? ls(raw) : raw.trim(); if ((list || v) && val(v) !== val(b[k])) o[k] = v }
        if (Object.keys(o).length) out[n] = o; else delete out[n]
      }
      return out
    }
    let slugTouched = false, firstTouched = !!s
    app.querySelector("form").oninput = e => {
      if (e.target.id === "first") firstTouched = true
      if (e.target.id === "slug") slugTouched = true
      if (e.target.id === "name") { if (!firstTouched) $("#first").value = e.target.value.trim().split(/\s+/)[0]; if (!s && !slugTouched) $("#slug").value = slugify(e.target.value) }
      ph()
    }
    if (name) { $("#name").value = name; $("#first").value = name.split(/\s+/)[0]; $("#slug").value = slugify(name) }
    ph()
    $("#bk").onclick = $("#cx").onclick = () => draw(false)
    $("form").onsubmit = async e => {
      e.preventDefault()
      const er = $(".er"), b = $("form .go"), q = read()
      const stop = (m, id) => { er.textContent = m; $("#" + id)?.focus() }
      for (const [k, m] of [["name", "Add the student's full name."], ["first", "Add the name you call them."]]) if (!q[k]) return stop(m, k)
      for (const k of ["previousDeal", "deal1", "deal2", "followersStart", "followersTarget"]) if (Number.isNaN(q[k])) return stop("Use a plain number, such as 3500 or 22k.", k)
      if (q.followersTarget && q.followersTarget <= (q.followersStart || 0)) return stop("The follower goal has to be higher than today's count.", "followersTarget")
      const ses = readSessions(); if (Object.keys(ses).length) q.sessions = ses
      const slug = s ? s.slug : slugify($("#slug").value || q.name)
      if (!slug) return stop("Add a portal link using letters or numbers.", "slug")
      b.disabled = true; er.textContent = ""
      try {
        const r = s ? await call("PATCH", "student", { profile: q }, slug) : await call("POST", "student", { profile: q, password: $("#password").value }, slug)
        if (r.status === 200) return list()
        if (r.status === 201) return ready(q, slug, r.body.password, true)
        if (r.body?.error === "bad_password") { stop(BADPW, "password"); b.disabled = false; return }
        stop(r.status === 409 ? "Another student already uses that portal link. Change it a little." : r.status === 401 ? "You were signed out. Open this page in a new tab, sign in, then save again." : "That didn't save. Try again.", r.status === 409 ? "slug" : "")
      } catch { stop("Can't reach the portal. Check your connection and try again.") }
      b.disabled = false
    }
  }

  // Adds every student in a setup file. Passwords are shown once, so they are listed even if a later student fails.
  async function addAll(students) {
    const made = [], had = [], bad = []
    for (const { slug, profile } of students) {
      let r = null
      try { r = await call("POST", "student", { profile }, slug) } catch {}
      if (r?.status === 201) made.push({ slug, p: profile, password: r.body.password })
      else (r?.status === 409 ? had : bad).push(profile?.first || slug)
    }
    if (!made.length && !bad.length) return list()
    const $ = screen(`<div class="in">${header()}<div class="hd"><div><h1>${made.length ? `${made.length} ${made.length === 1 ? "portal is" : "portals are"} ready` : "No portals added"}</h1><p class="mu">${made.length ? "Copy each welcome message now. Passwords are shown only once; you can always create a new one from the student list." : ""}${had.length ? ` Already set up and left as they were: ${esc(had.join(", "))}.` : ""}</p>${bad.length ? `<p class="er">Not added: ${esc(bad.join(", "))}. Load the same file again to retry.</p>` : ""}</div></div>
      ${made.map((m, n) => `<div class="cd"><h2>${esc(m.p.name)}</h2><div class="cr"><div><span>Link</span><b>${esc(portalUrl(m.slug))}</b></div><div><span>Password</span><b>${esc(m.password)}</b></div></div><div class="row"><button data-n="${n}">Copy welcome message</button></div></div>`).join("")}
      <div class="row"><button class="go" id="dn">Go to HQ</button></div></div>`)
    app.querySelectorAll("[data-n]").forEach(b => { b.onclick = () => { const m = made[b.dataset.n]; copy(welcome(m.p, m.slug, m.password), b) } })
    $("#dn").onclick = () => { at("students"); list() }
  }

  const welcome = (p, slug, password) => `Hey ${p.first}! Your Passion to Profit portal is ready.\n\nLink: ${portalUrl(slug)}\nPassword: ${password}\n\nIt has your roadmap, your 12 sessions, assignments and progress trackers. Start with "Your next step" on the first page.`
  function ready(p, slug, password, fresh) {
    const url = portalUrl(slug), login = `Link: ${url}\nPassword: ${password}`, msg = welcome(p, slug, password)
    const $ = screen(`<div class="in">${header()}<div class="hd"><div><h1>${fresh ? `${esc(p.first)}'s portal is ready` : "New password"}</h1><p class="mu">Copy the password now. It is shown only once; you can always create a new one from the student list.</p></div></div>
      <div class="cd hi"><div class="cr"><div><span>Link</span><b>${esc(url)}</b></div><div><span>Password</span><b>${esc(password)}</b></div></div><div class="row"><button class="go" id="cl">Copy login info</button><button id="cm">Copy welcome message</button><button id="op">Open portal</button><button class="t" id="dn">Back to HQ</button></div></div></div>`)
    $("#cl").onclick = e => copy(login, e.target)
    $("#cm").onclick = e => copy(msg, e.target)
    $("#op").onclick = () => DEMO ? open(slug, list) : location.assign("/students/" + slug)
    $("#dn").onclick = () => { at("students"); list() }
  }

  async function start() {
    if (DEMO) { ss.set(KEY, DEMO.token()); return list() }
    const slug = slugInUrl()
    if (!slug && !atHQ()) return void screen(`<div class="lg"><div>${brand}<h1>Roadmap to <em>success</em></h1><p class="mu">Open your portal with the personal link David sent you.</p></div></div>`)
    if (!auth.get()) return login()
    return slug ? open(slug) : list()
  }
  window.addEventListener("pageshow", e => { if (e.persisted && !DEMO) location.reload() })
  start()
})()
