/* Christmas decorations for the week of 24 to 27 December 2026.
   They switch themselves off at midnight, India time, after Sunday 27 December.
   To stop them earlier, change END. To remove them for good, delete this file and its script tag in index.html. */
(function () {
  'use strict';
  var START = Date.parse('2026-12-24T00:00:00+05:30'), END = Date.parse('2026-12-28T00:00:00+05:30'), now = Date.now();
  if (now < START || now >= END || !document.querySelector('#hdr')) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, KEY = 'vb-snow-off', off = false;
  try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}

  var css = '' +
    '.fx-hang{position:relative;height:0;z-index:40;pointer-events:none}.fx-hang svg{position:absolute;left:0;top:-7px;width:100%;overflow:visible;display:block}' +
    '.fx-sway{transform-box:fill-box;transform-origin:50% 0}.fx-bulb{opacity:.95}' +
    '.fx-hat{position:absolute;max-width:none;pointer-events:none;overflow:visible}#hdr .brand{position:relative}' +
    '.fx-foot{position:relative;height:0;pointer-events:none;z-index:3}.fx-foot svg{position:absolute;left:0;bottom:-1px;width:100%;height:auto;display:block}' +
    '.fx-wish{margin:0 0 34px;text-align:center;font:500 clamp(1.3rem,2.8vw,1.9rem)/1.3 var(--serif);color:var(--gold-300)}' +
    '.fx-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}' +
    '.fx-btn{position:fixed;left:16px;bottom:18px;z-index:46;width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:999px;border:1px solid var(--gold-400);background:#fff;color:var(--navy-900);font:700 .88rem/1 var(--sans);cursor:pointer;box-shadow:0 6px 20px rgba(12,16,56,.18)}' +
    '.fx-btn:focus-visible{outline:3px solid var(--gold-500);outline-offset:3px}' +
    'body.bot-open .fx-btn,body.menu-open .fx-btn,body.sheet-open .fx-btn{display:none}' +
    '@media (max-width:900px){.fx-btn{bottom:calc(84px + env(safe-area-inset-bottom));left:8px}}' +
    '@media (prefers-reduced-motion:no-preference){.fx-on .fx-sway{animation:fx-sway 4.2s ease-in-out infinite alternate}.fx-on .fx-bulb{animation:fx-glow 2.6s ease-in-out infinite alternate}}' +
    '@keyframes fx-sway{from{transform:rotate(-3.2deg)}to{transform:rotate(3.2deg)}}@keyframes fx-glow{from{opacity:.38}to{opacity:1}}' +
    '@media print{.fx-hang,.fx-foot,.fx-snow,.fx-btn,.fx-hat{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  var f = function (n) { return n.toFixed(1); };

  /* ornaments, each hung from 0,0 */
  function bauble(r, c, d) {
    return '<rect x="-3.2" y="-1" width="6.4" height="6" rx="1.5" fill="#e9b84c"/><circle cy="' + (r + 4) + '" r="' + r + '" fill="' + c + '"/><path d="M' + -r + ' ' + (r + 4) + 'a' + r + ' ' + r + ' 0 0 0 ' + 2 * r + ' 0" fill="' + d + '"/><path d="M' + f(-r * .98) + ' ' + (r + 2) + 'q' + r + ' ' + f(r * .42) + ' ' + f(r * 1.96) + ' 0" fill="none" stroke="#ffe2a0" stroke-width="' + f(r * .14) + '"/><ellipse cx="' + f(-r * .38) + '" cy="' + f(r * .55 + 4) + '" rx="' + f(r * .24) + '" ry="' + f(r * .15) + '" fill="#fff" opacity=".75" transform="rotate(-35 ' + f(-r * .38) + ' ' + f(r * .55 + 4) + ')"/>';
  }
  function star(r) {
    var p = ''; for (var i = 0; i < 10; i++) { var q = i % 2 ? r * .45 : r, a = i * Math.PI / 5; p += (i ? 'L' : 'M') + f(q * Math.sin(a)) + ' ' + f(r - q * Math.cos(a)); }
    return '<path d="' + p + 'z" fill="#ffc94d" stroke="#e39a1f" stroke-width="1.4" stroke-linejoin="round"/>';
  }
  function bell(s) {
    return '<g transform="scale(' + s + ')"><circle cy="25" r="3.8" fill="#b9791c"/><path d="M-13 22c3-3 3.4-7 3.6-12C-9.2 3.5-5.2 0 0 0s9.2 3.5 9.4 10c.2 5 .6 9 3.6 12z" fill="#f2b84b"/><path d="M-13.5 21.500h27" stroke="#b9791c" stroke-width="3" stroke-linecap="round"/><path d="M-5 4.500C-6.8 8-6.2 13-7.4 17" stroke="#ffe6ad" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M0 0c-3-5-10-5-10-1s6 4 10 1c4 3 10 3 10-1s-7-4-10 1" fill="#d3263a"/></g>';
  }
  function cane(s) {
    return '<g transform="scale(' + s + ')" fill="none" stroke-linecap="round"><path d="M4 38V8a7 7 0 0 0-14 0v4" stroke="#fff" stroke-width="7"/><path d="M4 38V8a7 7 0 0 0-14 0v4" stroke="#d3263a" stroke-width="7" stroke-dasharray="5 6" stroke-linecap="butt"/></g>';
  }

  var hang = document.createElement('div'); hang.className = 'fx-hang'; hang.setAttribute('aria-hidden', 'true');
  var head = document.querySelector('#hdr'); head.parentNode.insertBefore(hang, head.nextSibling);
  function garland() {
    seed = 11;
    var W = document.documentElement.clientWidth, small = W < 720, n = Math.max(2, Math.round(W / (small ? 190 : 300))), w = W / n, sag = small ? 15 : 30, a = '', b = '', c = '', bulbs = '', hangers = '', cols = ['#ffd35c', '#ff5a5f', '#7fb0ff', '#ffd35c', '#5fe39a'];
    var at = function (i, t) { return [i * w + w * t, 6 + sag * 4 * t * (1 - t)]; };
    for (var i = 0; i < n; i++) {
      var steps = Math.round(w / (small ? 3.4 : 3.6));
      for (var k = 0; k < steps; k++) {
        var p = at(i, k / steps), ang = rnd() * 6.283, l = (small ? 6 : 10) * (.6 + rnd() * .6), s = 'M' + f(p[0]) + ' ' + f(p[1]) + 'l' + f(Math.cos(ang) * l) + ' ' + f(Math.sin(ang) * l * .85);
        if (k % 3 === 0) a += s; else if (k % 3 === 1) b += s; else c += s;
      }
      var m = small ? 5 : 8;
      for (k = 0; k < m; k++) {
        p = at(i, (k + .5) / m); var col = cols[(k + i * 2) % 5], y = p[1] + (k % 2 ? 5 : -1);
        bulbs += '<g class="fx-bulb" style="animation-delay:-' + f(rnd() * 5) + 's"><circle cx="' + f(p[0]) + '" cy="' + f(y) + '" r="' + (small ? 7 : 10) + '" fill="' + col + '" opacity=".25"/><circle cx="' + f(p[0]) + '" cy="' + f(y) + '" r="' + (small ? 2.6 : 3.8) + '" fill="' + col + '"/></g>';
      }
    }
    /* longer at the sides, short in the middle, so nothing hangs over the words */
    var set = small ? [[.05, 6, 0], [.2, 2, 3], [.8, 2, 1], [.95, 8, 2]] : [[.02, 58, 0], [.058, 24, 1], [.2, 8, 4], [.36, 4, 5], [.5, 6, 1], [.64, 4, 3], [.8, 8, 2], [.905, 40, 4], [.945, 22, 5], [.98, 62, 3]];
    set.forEach(function (h, j) {
      var x = h[0] * W, edge = (W - Math.min(W * .94, 1220)) / 2 - 18; if (!small && h[1] > 10 && x > edge && x < W - edge) h[1] = 4; var i0 = Math.min(n - 1, Math.floor(x / w)), q = at(i0, (x - i0 * w) / w), k = small ? .58 : 1, o = [bauble(17 * k, '#d3263a', '#a81528'), star(17 * k), bauble(14 * k, '#CBA04B', '#A97C2B'), bell(1.05 * k), bauble(16 * k, '#1f8a55', '#14683e'), cane(1.05 * k)][h[2]];
      hangers += '<g transform="translate(' + f(q[0]) + ' ' + f(q[1]) + ')"><g class="fx-sway" style="animation-delay:-' + f(j * .7) + 's"><path d="M0 0v' + (h[1] + 1) + '" stroke="#e9b84c" stroke-width="1.3"/><g transform="translate(0 ' + h[1] + ')">' + o + '</g></g></g>';
    });
    hang.innerHTML = '<svg height="130" viewBox="0 0 ' + W + ' 130" preserveAspectRatio="none" focusable="false">' + hangers + '<g fill="none" stroke-linecap="round" stroke-width="' + (small ? 1.7 : 2.4) + '"><path d="' + a + '" stroke="#0f4a2c"/><path d="' + b + '" stroke="#1c7044"/><path d="' + c + '" stroke="#2f9560"/></g>' + bulbs + '</svg>';
  }
  garland();
  var rt, lw = innerWidth; addEventListener('resize', function () { if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(function () { garland(); size(); }, 160); });

  /* a hat for the logo */
  var brand = document.querySelector('#hdr .brand'), mark = brand && brand.querySelector('.brand-mark');
  if (mark) {
    var hat = document.createElement('span'); hat.setAttribute('aria-hidden', 'true'); hat.style.cssText = 'position:absolute;left:0;top:0;width:33px;height:27px';
    hat.innerHTML = '<svg class="fx-hat" viewBox="0 0 62 50" style="width:33px;height:27px;left:-9px;top:-13px;transform:rotate(-16deg)" focusable="false"><path d="M8 38C12 16 26 4 40 7c9 2 13 9 14 17-5-4-9-4-11-1l5 15z" fill="#d3263a"/><path d="M8 38C12 16 26 4 40 7 28 10 22 22 22 38z" fill="#ee4557" opacity=".7"/><rect x="2" y="33" width="50" height="13" rx="6.5" fill="#fff" stroke="#d7dcf3"/><circle cx="54" cy="26" r="6.5" fill="#fff" stroke="#d7dcf3"/></svg>';
    brand.appendChild(hat);
  }

  /* snowy hills and trees along the top of the footer */
  var foot = document.querySelector('.footer');
  if (foot) {
    var tree = function (x, y, s, lit) {
      var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="-8" width="8" height="12" fill="#5b3a22"/>';
      [[34, -6, 0], [27, -28, 1], [19, -48, 2]].forEach(function (t) { g += '<path d="M' + -t[0] + ' ' + t[1] + 'L0 ' + (t[1] - 38) + 'L' + t[0] + ' ' + t[1] + 'q-' + t[0] + ' 9-' + 2 * t[0] + ' 0z" fill="' + ['#125032', '#18683f', '#1f8150'][t[2]] + '"/><path d="M' + f(-t[0] * .42) + ' ' + f(t[1] - 21) + 'L0 ' + (t[1] - 38) + 'L' + f(t[0] * .42) + ' ' + f(t[1] - 21) + 'q-6 6-10 1q-5 6-9 0q-5 4-9-1z" fill="#fff"/>'; });
      if (lit) { [[-14, -12], [9, -16], [-6, -34], [12, -33], [0, -52], [20, -9]].forEach(function (d, i) { g += '<circle class="fx-bulb" style="animation-delay:-' + i * .6 + 's" cx="' + d[0] + '" cy="' + d[1] + '" r="3.2" fill="' + ['#ffd35c', '#ff6b6f', '#8fb8ff'][i % 3] + '"/>'; }); g += '<g transform="translate(0 -98)">' + star(9) + '</g>'; }
      return g + '</g>';
    };
    var fd = document.createElement('div'); fd.className = 'fx-foot'; fd.setAttribute('aria-hidden', 'true');
    fd.innerHTML = '<svg viewBox="0 0 1440 120" focusable="false"><path d="M0 92C160 62 300 70 470 88S800 58 1000 80s300-14 440 4v40H0z" fill="#cbd6ea"/>' + tree(92, 86, .62) + tree(150, 90, .85, 1) + tree(214, 92, .56) + tree(1236, 88, .6) + tree(1300, 92, .88, 1) + tree(1366, 94, .58) + '<path d="M0 104C190 80 420 104 640 100S1080 84 1440 102v20H0z" fill="#fff"/><path d="M0 114c240-12 480 4 720 0s480-8 720 0v8H0z" fill="#06101F"/></svg>';
    foot.parentNode.insertBefore(fd, foot);
    var w = document.createElement('p'); w.className = 'fx-wish'; w.textContent = 'Merry Christmas from all of us at VB Associates';
    (foot.querySelector('.wrap') || foot).insertBefore(w, (foot.querySelector('.wrap') || foot).firstChild);
  }

  if (calm) return;   /* people who asked for less motion get still decorations and no snow */
  var root = document.documentElement, cv = document.createElement('canvas'), x = cv.getContext('2d'), F = [], W, Hh, run = 0, last = 0, spr;
  cv.className = 'fx-snow'; cv.setAttribute('aria-hidden', 'true');
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; Hh = innerHeight; cv.width = W * d; cv.height = Hh * d; x.setTransform(d, 0, 0, d, 0, 0);
    spr = document.createElement('canvas'); spr.width = spr.height = 32; var s = spr.getContext('2d'), g = s.createRadialGradient(16, 16, 3, 16, 16, 15);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.95)'); g.addColorStop(.68, 'rgba(120,146,190,.5)'); g.addColorStop(1, 'rgba(120,146,190,0)'); s.fillStyle = g; s.fillRect(0, 0, 32, 32);
    var n = Math.round(Math.min(110, Math.max(34, W * Hh / 14500))); F = [];
    for (var i = 0; i < n; i++) { var z = Math.pow(Math.random(), 1.8); F.push({ x: Math.random() * W, y: Math.random() * Hh, z: z, r: 2.2 + z * 4.4, v: 24 + z * 46, p: Math.random() * 6.283, s: 8 + Math.random() * 18 }); }
  }
  function tick(t) {
    if (!run) return; var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; x.clearRect(0, 0, W, Hh);
    for (var i = 0; i < F.length; i++) { var q = F[i]; q.y += q.v * dt; q.p += dt * .9; if (q.y > Hh + 10) { q.y = -10; q.x = Math.random() * W; } x.globalAlpha = .5 + .45 * q.z; x.drawImage(spr, q.x + Math.sin(q.p) * q.s - q.r, q.y - q.r, q.r * 2, q.r * 2); }
    requestAnimationFrame(tick);
  }
  function go(on) { root.classList.toggle('fx-on', on); cv.style.display = on ? '' : 'none'; if (on && !run) { run = 1; last = performance.now(); requestAnimationFrame(tick); } else if (!on) run = 0; }
  size(); document.body.appendChild(cv);
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'fx-btn'; btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500M3.200 10.600l3.500-.9-.9-3.500M20.800 13.400l-3.500.9.9 3.500M3.200 13.400l3.500.9-.9 3.500M20.800 10.600l-3.500-.9.9-3.500"/></svg>';
  var label = function () { btn.title = off ? 'Let it snow' : 'Stop the snow'; btn.setAttribute('aria-label', btn.title); btn.style.opacity = off ? .6 : 1; }; label();
  btn.addEventListener('click', function () { off = !off; label(); go(!off); try { localStorage.setItem(KEY, off ? '1' : '0'); } catch (e) {} });
  document.body.appendChild(btn); go(!off);
  document.addEventListener('visibilitychange', function () { if (document.hidden) run = 0; else if (!off) go(true); });
})();
