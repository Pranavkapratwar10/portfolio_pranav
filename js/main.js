/* ============================================================
   Portfolio interactions: toss, theme, nav, reveal, counters,
   scorecard, project cards + modal, stadium skills, contact.
   ============================================================ */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- toss preloader ---------- */
  const toss = $("#toss");
  let tossDone = false;
  function endToss() {
    if (tossDone) return; tossDone = true;
    toss.classList.add("done");
    setTimeout(() => toss.remove(), 800);
  }
  if (store.get("pk-toss") || reduced) { endToss(); }
  else {
    setTimeout(() => { $("#tossText").textContent = "Pranav wins the toss and elects to BUILD!"; }, 1900);
    setTimeout(() => { store.set("pk-toss", "1"); endToss(); }, 3300);
  }
  $("#tossSkip").addEventListener("click", () => { store.set("pk-toss", "1"); endToss(); });

  /* ---------- theme (day / night match) ---------- */
  const root = document.documentElement;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    $("#themeIcon").textContent = t === "day" ? "☀️" : "🌙";
    const m = $('meta[name="theme-color"]'); if (m) m.content = t === "day" ? "#f7f3e6" : "#06140d";
    store.set("pk-theme", t);
  }
  setTheme(store.get("pk-theme") === "day" ? "day" : "night");
  $("#themeBtn").addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "day" ? "night" : "day"));

  /* ---------- nav ---------- */
  const navLinks = $("#navLinks"), burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.textContent = open ? "✕" : "☰";
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => { navLinks.classList.remove("open"); burger.textContent = "☰"; burger.setAttribute("aria-expanded", "false"); }));
  const secs = $$("main section[id]");
  const navMap = {}; $$("#navLinks a").forEach((a) => { navMap[a.dataset.s] = a; });
  const spy = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { $$("#navLinks a").forEach((a) => a.classList.remove("on")); const a = navMap[e.target.id]; if (a) a.classList.add("on"); } });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => spy.observe(s));

  /* ---------- run bar (scroll progress) ---------- */
  const fill = $("#runbarFill"), ballEl = $("#runbarBall");
  function progress() {
    const h = document.documentElement;
    const p = Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    fill.style.width = p * 100 + "%"; ballEl.style.left = p * 100 + "%";
  }
  window.addEventListener("scroll", progress, { passive: true }); progress();
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

  /* ---------- typed roles ---------- */
  const roleEl = $("#roleText"); let ri = 0;
  setInterval(() => {
    ri = (ri + 1) % DATA.roles.length;
    roleEl.style.opacity = 0;
    setTimeout(() => { roleEl.textContent = DATA.roles[ri]; roleEl.style.opacity = 1; }, 250);
  }, 2800);
  roleEl.style.transition = "opacity .25s";

  /* ---------- ticker ---------- */
  const tickHtml = DATA.ticker.map((t) => "<span>" + esc(t) + "</span>").join("");
  $("#tickerTrack").innerHTML = tickHtml + tickHtml;

  /* ---------- reveal + counters ---------- */
  function countUp(el) {
    const to = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || "0", 10), suf = el.dataset.suffix || "";
    if (reduced) { el.textContent = to.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, dec ? "" : ",") + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = to * e;
      el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      if (e.target.matches("[data-count]")) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  function watchReveals() { $$(".reveal:not(.in)").forEach((r) => io.observe(r)); }

  /* ---------- scorecard (experience) ---------- */
  const X = DATA.experience;
  $("#expRole").textContent = X.role; $("#expCompany").textContent = X.company;
  $("#expPlace").textContent = "📍 " + X.place; $("#expPeriod").textContent = "🗓️ " + X.period;
  $("#scRows").innerHTML = X.rows.map((r, i) => `
    <div class="sc-row">
      <button class="sc-row-main" aria-expanded="false" aria-controls="scd${i}">
        <span class="sc-num">${i + 1}</span>
        <span class="sc-task">${esc(r.task)}</span>
        <span class="sc-tools">${esc(r.tools)}</span>
        <span class="sc-runs">${r.metric ? `<b>${esc(r.metric)}</b><em>${esc(r.result)}</em>` : `<em>${esc(r.result)}</em>`}<span class="arrow">▶</span></span>
      </button>
      <div class="sc-detail" id="scd${i}"><p>${esc(r.text)}</p></div>
    </div>`).join("");
  $$(".sc-row").forEach((row) => {
    const btn = $(".sc-row-main", row), det = $(".sc-detail", row);
    btn.addEventListener("click", () => {
      const open = row.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      det.style.maxHeight = open ? det.scrollHeight + "px" : "0px";
    });
  });
  const firstRow = $(".sc-row"); if (firstRow) { setTimeout(() => $(".sc-row-main", firstRow).click(), 600); }

  /* ---------- projects ---------- */
  const cards = $("#cards"), modal = $("#modal"), mBody = $("#mBody");
  const catName = { genai: "GenAI", nlp: "NLP", web: "Full-Stack", ml: "ML" };
  function renderCards(filter) {
    const list = DATA.projects.filter((p) => filter === "all" || p.cats.includes(filter));
    if (!list.length) { cards.innerHTML = '<p class="empty">No matches in this category yet.</p>'; return; }
    cards.innerHTML = list.map((p, i) => `
      <button class="pcard" data-id="${p.id}" style="animation-delay:${i * 70}ms" aria-label="Open ${esc(p.title)} details">
        <div class="pc-top"><span>MATCH ${String(DATA.projects.indexOf(p) + 1).padStart(2, "0")}</span><span class="badge">${esc(p.badge)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.tagline)}</p>
        <div class="pc-stats">${p.stats.map((s) => `<div><b>${esc(s[1])}</b><small>${esc(s[0])}</small></div>`).join("")}</div>
        <div class="pc-stack">${p.stack.slice(0, 5).map((s) => `<span>${esc(s)}</span>`).join("")}${p.stack.length > 5 ? `<span>+${p.stack.length - 5}</span>` : ""}</div>
        <span class="pc-open">Open scorecard ▸</span>
      </button>`).join("");
  }
  renderCards("all");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter").forEach((f) => { f.classList.toggle("on", f === b); f.setAttribute("aria-selected", String(f === b)); });
    renderCards(b.dataset.f);
  });
  cards.addEventListener("click", (e) => { const c = e.target.closest(".pcard"); if (c) openProject(c.dataset.id); });

  function openProject(id) {
    const p = DATA.projects.find((x) => x.id === id); if (!p) return;
    mBody.innerHTML = `
      <span class="badge">${esc(p.badge)}</span>
      <h3 id="mTitle">${esc(p.title)}</h3>
      <p class="m-tag">${esc(p.tagline)}</p>
      ${p.description.map((d) => `<p>${esc(d)}</p>`).join("")}
      <h4>Key features</h4>
      <ul class="m-feats">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <h4>Tech stack</h4>
      <div class="m-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      <div class="m-actions">
        ${p.live ? `<a class="btn btn-red" href="${p.live}" target="_blank" rel="noopener">🌐 Live demo ↗</a>` : ""}
        ${p.code ? `<a class="btn btn-ghost" href="${p.code}" target="_blank" rel="noopener">💻 View code ↗</a>` : ""}
      </div>
      ${!p.code && !p.live ? '<p class="m-note">This was a company project, so there is no public code or demo link.</p>' : ""}
      ${p.live ? '<p class="m-note">Free hosting can take up to a minute to wake up on the first visit.</p>' : ""}`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    modal.scrollTop = 0;
  }
  $("#mClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- stadium (skills) ---------- */
  const S = DATA.stands, N = S.length, CX = 300, CY = 300, R1 = 205, R2 = 288;
  const rad = (d) => (d * Math.PI) / 180;
  const pt = (r, d) => [CX + r * Math.cos(rad(d)), CY + r * Math.sin(rad(d))];
  const total = S.reduce((n, s) => n + s.skills.length, 0);
  $("#capacity").textContent = "Capacity: " + total + " skills across " + N + " stands.";
  function sectorPath(a0, a1) {
    const o0 = pt(R2, a0), o1 = pt(R2, a1), i1 = pt(R1, a1), i0 = pt(R1, a0);
    return `M${o0[0].toFixed(1)} ${o0[1].toFixed(1)}A${R2} ${R2} 0 0 1 ${o1[0].toFixed(1)} ${o1[1].toFixed(1)}L${i1[0].toFixed(1)} ${i1[1].toFixed(1)}A${R1} ${R1} 0 0 0 ${i0[0].toFixed(1)} ${i0[1].toFixed(1)}Z`;
  }
  let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let svg = `<defs>
    <radialGradient id="gl"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="pg"><stop offset="0" stop-color="#fff6c8" stop-opacity=".35"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="${CX}" cy="${CY}" r="296" fill="rgba(0,0,0,.25)"/>`;
  // grass stripes
  const cols = ["#13703f", "#0f5f35"];
  for (let r = R1 - 6, k = 0; r > 10; r -= 24, k++) svg += `<circle cx="${CX}" cy="${CY}" r="${r}" fill="${cols[k % 2]}"/>`;
  svg += `<circle class="pitch-glow" cx="${CX}" cy="${CY}" r="${R1 - 6}" fill="url(#pg)"/>
    <circle cx="${CX}" cy="${CY}" r="${R1 - 8}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-dasharray="10 8"/>
    <circle cx="${CX}" cy="${CY}" r="108" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 7"/>
    <rect x="${CX - 15}" y="${CY - 60}" width="30" height="120" rx="3" fill="#c9a96b"/>
    <path d="M${CX - 22} ${CY - 44}h44M${CX - 22} ${CY + 44}h44M${CX - 15} ${CY - 30}h30M${CX - 15} ${CY + 30}h30" stroke="#fff" stroke-width="1.6" fill="none"/>
    <g fill="#f3e7c4"><rect x="${CX - 6}" y="${CY - 62}" width="2" height="9"/><rect x="${CX - 1}" y="${CY - 62}" width="2" height="9"/><rect x="${CX + 4}" y="${CY - 62}" width="2" height="9"/>
    <rect x="${CX - 6}" y="${CY + 53}" width="2" height="9"/><rect x="${CX - 1}" y="${CY + 53}" width="2" height="9"/><rect x="${CX + 4}" y="${CY + 53}" width="2" height="9"/></g>
    <circle cx="${CX}" cy="${CY - 24}" r="4" fill="#e0303b"/>`;
  const gap = 1.6, span = 360 / N;
  S.forEach((s, i) => {
    const a0 = -90 + i * span + gap, a1 = -90 + (i + 1) * span - gap, mid = (a0 + a1) / 2;
    const tx = Math.cos(rad(mid)) * 9, ty = Math.sin(rad(mid)) * 9;
    const lab = pt((R1 + R2) / 2 + 4, mid);
    let crowd = "";
    for (let c = 0; c < 26 + s.skills.length * 2; c++) {
      const rr = R1 + 14 + rnd() * (R2 - R1 - 28), aa = a0 + 4 + rnd() * (a1 - a0 - 8), p = pt(rr, aa);
      crowd += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(1.4 + rnd() * 1.2).toFixed(1)}" fill="#fff" style="animation-delay:${(rnd() * 2.4).toFixed(2)}s"/>`;
    }
    svg += `<g class="sector${i === 0 ? " on" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(s.name)}, ${s.skills.length} skills" style="--c:${s.color};--tx:${tx.toFixed(1)}px;--ty:${ty.toFixed(1)}px">
      <path d="${sectorPath(a0, a1)}" fill="${s.color}"/>
      <g class="crowd">${crowd}</g>
      <text x="${lab[0].toFixed(1)}" y="${(lab[1] + 7).toFixed(1)}" text-anchor="middle">${esc(s.short)}</text>
    </g>`;
  });
  // floodlight towers
  [[34, 34], [566, 34], [34, 566], [566, 566]].forEach((p) => { svg += `<circle cx="${p[0]}" cy="${p[1]}" r="34" fill="url(#gl)" class="pitch-glow"/><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff6c8"/>`; });
  $("#stadium").innerHTML = svg;

  const panel = $("#standPanel"), legend = $("#legend");
  legend.innerHTML = S.map((s, i) => `<button type="button" data-i="${i}" style="--c:${s.color}" role="listitem"><i></i>${esc(s.name)}</button>`).join("");
  function selectStand(i) {
    const s = S[i];
    $$(".sector").forEach((g) => g.classList.toggle("on", +g.dataset.i === i));
    $$("#legend button").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
    panel.style.setProperty("--c", s.color);
    panel.innerHTML = `
      <span class="sp-kicker">STAND ${String(i + 1).padStart(2, "0")} · ${s.skills.length} SEATS</span>
      <h3>${esc(s.name)}</h3>
      <p class="sp-tag">${esc(s.tag)}</p>
      <span class="sp-star">⭐ STAR PLAYER · ${esc(s.star)}</span>
      <ul class="team-sheet">${s.skills.map((k, n) => `<li style="animation-delay:${n * 45}ms"><i>${n + 1}</i>${esc(k)}</li>`).join("")}</ul>`;
  }
  $("#stadium").addEventListener("mouseover", (e) => { const g = e.target.closest(".sector"); if (g) selectStand(+g.dataset.i); });
  $("#stadium").addEventListener("click", (e) => { const g = e.target.closest(".sector"); if (g) selectStand(+g.dataset.i); });
  $("#stadium").addEventListener("keydown", (e) => { const g = e.target.closest(".sector"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectStand(+g.dataset.i); } });
  legend.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) selectStand(+b.dataset.i); });
  selectStand(0);

  /* ---------- trophies ---------- */
  $("#trophyGrid").innerHTML = DATA.trophies.map((t) => `
    <article class="trophy reveal">
      <span class="ic">${t.icon}</span>
      <h3>${esc(t.title)}</h3>
      <div class="big" ${t.count ? `data-count="${t.count}" data-suffix="${t.suffix || ""}"` : ""}>${esc(t.big)}</div>
      <p>${esc(t.sub)}</p>
    </article>`).join("");

  /* ---------- career + certs ---------- */
  $("#careerTable").innerHTML = DATA.education.map((e) => `
    <div class="cr-row">
      <span class="cr-year">${esc(e.year)}</span>
      <div><div class="cr-level">${esc(e.level)}</div><div class="cr-place">${esc(e.place)}</div></div>
      <div class="cr-score"><b>${esc(e.score)}</b>${e.note ? `<small>${esc(e.note)}</small>` : ""}</div>
    </div>`).join("");
  $("#certs").innerHTML = DATA.certs.map((c) => `<div class="cert"><i>📜</i><div><b>${esc(c.name)}</b><span>${esc(c.year)}</span></div></div>`).join("");

  /* ---------- contact ---------- */
  const L = DATA.links;
  $("#mailLink").href = "mailto:" + L.email; $("#mailText").textContent = L.email;
  $("#liLink").href = L.linkedin; $("#ghLink").href = L.github;
  $("#copyMail").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(L.email); b.textContent = "Copied ✓"; } catch (err) { b.textContent = "Select & copy"; }
    setTimeout(() => { b.textContent = "Copy"; }, 1800);
  });
  
  $("#contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const n = $("#cfName"), m = $("#cfEmail"), t = $("#cfMsg");
    let ok = true;
    [n, m, t].forEach((f) => { const bad = !f.value.trim() || (f === m && !/^\S+@\S+\.\S+$/.test(f.value.trim())); f.classList.toggle("bad", bad); if (bad) ok = false; });
    const note = $("#formNote");
    if (!ok) { note.textContent = "Please fill in all three fields with a valid email."; note.style.color = "#e63946"; return; }
    
    // Show sending message
    const submitBtn = $("#contactForm button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    note.textContent = "Sending your message...";
    note.style.color = "#f5c542";
    
    // Prepare form data
    const formData = new FormData();
    formData.append('access_key', '58dc294f-be55-46e2-b528-be7c8c78d03e');
    formData.append('subject', 'Portfolio Contact from ' + n.value.trim());
    formData.append('from_name', n.value.trim());
    formData.append('email', m.value.trim());
    formData.append('message', t.value.trim());
    formData.append('to_email', L.email);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        note.textContent = "✓ Message sent successfully! Pranav will get back to you soon.";
        note.style.color = "#52b788";
        // Clear form
        n.value = ""; m.value = ""; t.value = "";
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      note.textContent = "Failed to send. Please email directly at " + L.email;
      note.style.color = "#e63946";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  /* ---------- six! easter egg: press "6" anywhere ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "6" || /input|textarea/i.test((e.target.tagName || ""))) return;
    const p = document.createElement("div"); p.className = "score-pop"; p.textContent = "SIX! 🏏";
    p.style.left = 20 + Math.random() * 60 + "vw"; p.style.top = 30 + Math.random() * 40 + "vh";
    document.body.appendChild(p); setTimeout(() => p.remove(), 1200);
  });

  watchReveals();
  // hero score tiles count up on load
  $$(".score-tile [data-count]").forEach(countUp);
})();
