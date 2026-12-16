/* ============================================================
   NET PRACTICE: a small timing game on a <canvas>.
   A ball is bowled down the pitch. Press Space / click / tap
   when it reaches the bat. Better timing = more runs.
   12 balls, 3 wickets.
   ============================================================ */
(function () {
  const canvas = document.getElementById("game");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 520, H = 340;
  const el = {
    runs: document.getElementById("gRuns"),
    wkts: document.getElementById("gWkts"),
    overs: document.getElementById("gOvers"),
    best: document.getElementById("gBest"),
    msg: document.getElementById("gMsg"),
    start: document.getElementById("gStart")
  };

  const MAX_BALLS = 12, MAX_WKTS = 3;
  const HIT_T = 0.86;                 // pitch progress where the bat is
  let state = "idle";                 // idle | bowling | hit | bowled | between | over
  let runs = 0, wkts = 0, balls = 0, best = 0;
  let ball = null, popups = [], bits = [], swing = 0, shake = 0, wait = 0;

  try { best = parseInt(localStorage.getItem("pk-best") || "0", 10) || 0; } catch (e) { /* storage blocked */ }
  el.best.textContent = best;

  function pitchHalf(y) { return 38 + (y - 20) * (112 / 280); }   // half-width of pitch at height y
  function yAt(t) { return 40 + t * 222; }

  function newBall() {
    ball = { t: 0, dur: 1.15 + Math.random() * 0.75, lane: (Math.random() - 0.5) * 0.5, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 };
    state = "bowling";
  }

  function reset() {
    runs = 0; wkts = 0; balls = 0; popups = []; bits = [];
    update();
    el.msg.classList.add("hide");
    wait = 0.5; state = "between";
  }

  function update() {
    el.runs.textContent = runs;
    el.wkts.textContent = wkts;
    el.overs.textContent = Math.floor(balls / 6) + "." + (balls % 6);
  }

  function finish() {
    state = "over";
    if (runs > best) {
      best = runs; el.best.textContent = best;
      try { localStorage.setItem("pk-best", String(best)); } catch (e) { /* ignore */ }
    }
    let verdict = runs >= 30 ? "Match winner!" : runs >= 18 ? "Solid innings" : runs >= 8 ? "Good start" : "Back to the nets";
    el.msg.innerHTML = "<b>" + verdict + "</b><span>" + runs + " runs · " + wkts + " wickets · " + Math.floor(balls / 6) + "." + (balls % 6) + " overs</span>";
    const b = document.createElement("button");
    b.className = "btn btn-red btn-sm"; b.type = "button"; b.textContent = "↻ Play again";
    b.addEventListener("click", function (e) { e.stopPropagation(); reset(); canvas.focus({ preventScroll: true }); });
    el.msg.appendChild(b);
    el.msg.classList.remove("hide");
  }

  function pop(text, color, x, y) { popups.push({ text: text, color: color, x: x, y: y, life: 1 }); }

  function confetti(x, y) {
    const cols = ["#f5c542", "#e0303b", "#4cc9f0", "#1fa05a", "#ffffff"];
    for (let i = 0; i < 34; i++) {
      const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 4.5;
      bits.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, life: 1, c: cols[i % cols.length], r: 2 + Math.random() * 3 });
    }
  }

  function swingBat() {
    if (state === "idle" || state === "over") return;
    if (state !== "bowling" || !ball) return;
    swing = 1;
    const err = Math.abs(ball.t - HIT_T) * ball.dur * 1000;     // timing error in ms
    balls++;
    let r, label, color;
    if (ball.t < 0.55) { r = 0; label = "TOO EARLY"; color = "#9fb7a7"; }
    else if (err < 70) { r = 6; label = "SIX!"; color = "#f5c542"; }
    else if (err < 150) { r = 4; label = "FOUR!"; color = "#4cc9f0"; }
    else if (err < 260) { r = 2; label = "2 RUNS"; color = "#6be3a2"; }
    else if (err < 400) { r = 1; label = "SINGLE"; color = "#ffffff"; }
    else { r = 0; label = "MISSED"; color = "#9fb7a7"; }

    ball.y = yAt(ball.t); ball.x = W / 2 + ball.lane * pitchHalf(ball.y);
    const dir = Math.random() < 0.5 ? -1 : 1;
    if (r === 6) { ball.vx = dir * 2.4; ball.vy = -4.2; ball.vz = 6.5; confetti(ball.x, ball.y); }
    else if (r === 4) { ball.vx = dir * 6; ball.vy = -2.2; ball.vz = 1.2; shake = 6; }
    else if (r > 0) { ball.vx = dir * 2.4; ball.vy = -1.8; ball.vz = 2; }
    else { ball.vx = dir * 0.8; ball.vy = 1.2; ball.vz = 0.5; }
    ball.runs = r;
    runs += r;
    pop(label, color, ball.x, ball.y - 24);
    state = "hit"; wait = 0.95;
    update();
  }

  function bowled() {
    balls++; wkts++; shake = 8;
    pop("BOWLED!", "#e0303b", W / 2, 250);
    state = "bowled"; wait = 1.0;
    update();
  }

  function next() {
    if (wkts >= MAX_WKTS || balls >= MAX_BALLS) return finish();
    newBall();
  }

  /* ---------------- drawing ---------------- */
  function drawField() {
    // grass with mowing stripes
    for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? "#0e5a31" : "#12683a"; ctx.fillRect(0, i * (H / 9), W, H / 9 + 1); }
    // boundary arc
    ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.ellipse(W / 2, H + 120, 330, 300, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); ctx.setLineDash([]);
    // pitch (trapezoid)
    ctx.fillStyle = "#c9a96b";
    ctx.beginPath(); ctx.moveTo(W / 2 - pitchHalf(20), 20); ctx.lineTo(W / 2 + pitchHalf(20), 20); ctx.lineTo(W / 2 + pitchHalf(310), 310); ctx.lineTo(W / 2 - pitchHalf(310), 310); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,.08)";
    ctx.beginPath(); ctx.moveTo(W / 2 - pitchHalf(20), 20); ctx.lineTo(W / 2 - pitchHalf(310), 310); ctx.lineTo(W / 2 - pitchHalf(310) + 40, 310); ctx.lineTo(W / 2 - pitchHalf(20) + 10, 20); ctx.fill();
    // creases
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2.5;
    [[262, 1], [292, 1], [44, .4]].forEach(function (c) { const y = c[0], k = c[1]; ctx.beginPath(); ctx.moveTo(W / 2 - pitchHalf(y) * k - 6, y); ctx.lineTo(W / 2 + pitchHalf(y) * k + 6, y); ctx.stroke(); });
    // bowler end stumps
    stumps(W / 2, 40, .45);
    // striker stumps
    stumps(W / 2, 300, 1);
  }

  function stumps(x, y, s) {
    ctx.fillStyle = "#f3e7c4";
    for (let i = -1; i <= 1; i++) ctx.fillRect(x + i * 9 * s - 1.5 * s, y - 34 * s, 3 * s, 34 * s);
    ctx.fillRect(x - 12 * s, y - 36 * s, 11 * s, 2.5 * s); ctx.fillRect(x + 1 * s, y - 36 * s, 11 * s, 2.5 * s);
  }

  function drawBatter() {
    const x = W / 2 + 56, y = 296;
    ctx.save(); ctx.translate(x, y);
    // legs + body
    ctx.fillStyle = "#f4f4f0"; ctx.fillRect(-12, -42, 9, 42); ctx.fillRect(2, -42, 9, 42);
    ctx.fillStyle = "#1fa05a"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-16, -90, 32, 52, 8) : ctx.rect(-16, -90, 32, 52); ctx.fill();
    ctx.fillStyle = "#f5c542"; ctx.font = "16px 'Bebas Neue', Impact, sans-serif"; ctx.textAlign = "center"; ctx.fillText("10", 0, -60);
    // head + helmet
    ctx.fillStyle = "#e8b48a"; ctx.beginPath(); ctx.arc(0, -102, 11, 0, 7); ctx.fill();
    ctx.fillStyle = "#0a3b22"; ctx.beginPath(); ctx.arc(0, -105, 12, Math.PI, 0); ctx.fill();
    // bat (swings)
    const ang = -0.5 + swing * 2.4;
    ctx.translate(-10, -58); ctx.rotate(ang);
    ctx.fillStyle = "#d9b25f"; ctx.fillRect(-4, 0, 8, 62); ctx.fillStyle = "#6b3f12"; ctx.fillRect(-3, -16, 6, 16);
    ctx.restore();
  }

  function drawBall() {
    if (!ball) return;
    let bx, by, r, shadowY, lift = 0;
    if (state === "bowling") {
      by = yAt(ball.t); bx = W / 2 + ball.lane * pitchHalf(by); r = 4 + ball.t * 9; shadowY = by + 6;
      // small bounce
      lift = Math.abs(Math.sin(ball.t * Math.PI * 2.2)) * 16 * (1 - ball.t * .4);
    } else { bx = ball.x; by = ball.y; r = 8 + ball.z * 0.9; shadowY = by + ball.z * 0.4; lift = ball.z * 1.5; }
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(bx, shadowY, r * 1.1, r * .45, 0, 0, 7); ctx.fill();
    const g = ctx.createRadialGradient(bx - r * .35, by - lift - r * .35, r * .15, bx, by - lift, r);
    g.addColorStop(0, "#ff6a6f"); g.addColorStop(1, "#b3151f");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by - lift, r, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = Math.max(1, r * .12);
    ctx.beginPath(); ctx.arc(bx, by - lift, r * .72, 0.5, 2.6); ctx.stroke();
  }

  function drawHitZone() {
    if (state !== "bowling") return;
    const y = yAt(HIT_T), hw = pitchHalf(y);
    ctx.strokeStyle = "rgba(245,197,66,.8)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(W / 2 - hw, y); ctx.lineTo(W / 2 + hw, y); ctx.stroke(); ctx.setLineDash([]);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - (frame.last || now)) / 1000); frame.last = now;

    if (state === "bowling") {
      ball.t += dt / ball.dur;
      if (ball.t >= 1.0) bowled();
    } else if (state === "hit") {
      ball.x += ball.vx; ball.y += ball.vy;
      ball.z = Math.max(0, ball.z + ball.vz); ball.vz -= 0.18;
      wait -= dt; if (wait <= 0) next();
    } else if (state === "bowled" || state === "between") {
      wait -= dt; if (wait <= 0) next();
    }
    swing = Math.max(0, swing - dt * 3.2);
    shake = Math.max(0, shake - dt * 22);

    ctx.save();
    if (shake > 0.2) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
    ctx.clearRect(0, 0, W, H);
    drawField(); drawHitZone(); drawBatter();
    if (ball && state !== "between" && state !== "bowled") drawBall();

    bits = bits.filter(function (b) { b.x += b.vx; b.y += b.vy; b.vy += 0.12; b.life -= dt * 0.9; if (b.life > 0) { ctx.globalAlpha = b.life; ctx.fillStyle = b.c; ctx.fillRect(b.x, b.y, b.r, b.r); ctx.globalAlpha = 1; } return b.life > 0; });
    popups = popups.filter(function (p) { p.y -= 0.6; p.life -= dt * 0.9; if (p.life > 0) { ctx.globalAlpha = Math.min(1, p.life * 1.6); ctx.fillStyle = p.color; ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 4; ctx.font = "44px 'Bebas Neue', Impact, sans-serif"; ctx.textAlign = "center"; ctx.strokeText(p.text, p.x, p.y); ctx.fillText(p.text, p.x, p.y); ctx.globalAlpha = 1; } return p.life > 0; });
    ctx.restore();
    requestAnimationFrame(frame);
  }

  /* ---------------- input ---------------- */
  function onHit(e) {
    if (e) e.preventDefault();
    if (state === "idle") { return; }
    swingBat();
  }
  canvas.addEventListener("pointerdown", onHit);
  canvas.addEventListener("keydown", function (e) { if (e.code === "Space" || e.code === "Enter") onHit(e); });
  el.start.addEventListener("click", function () { reset(); canvas.focus({ preventScroll: true }); });

  update();
  requestAnimationFrame(frame);

  // expose a tiny hook so tests / other scripts can read the state
  window.__net = { get state() { return state; }, hit: swingBat };
})();
