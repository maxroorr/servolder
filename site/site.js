(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; const D = document.documentElement; if (!calm) D.classList.add('js');
  const clamp = (x) => Math.max(0, Math.min(1, x)), seg = (p, a, b) => clamp((p - a) / (b - a)), ease = (t) => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, mix = (a, b, t) => a + (b - a) * t;
  /* Film: five server units become the five cards of the app, exactly where the app draws them. */
  const film = $('#film'), units = $$('.unit'), win = $('.win'), say = $('.say'), caps = $$('.cap'), codeL = $('.code.l'), codeR = $('.code.r'); let W, H, G;
  const CARD = [262, 477.5, 693.3, 909, 1124.5], CW = 203.7, CY = 158;
  function measure() {
    W = innerWidth; H = $('.pin').clientHeight; const wide = W > 980; const rs = wide ? Math.min(1.12, W / 1280, H / 640) : Math.max(0.42, Math.min(0.8, W / 460, (H - 470) / 430));
    const ws = Math.min((W - (W > 700 ? 80 : 20)) / 1360, (H - (W > 700 ? 250 : 260)) / 840); const wx = (W - 1360 * ws) / 2, wy = Math.max(H * 0.27, (H - 840 * ws) / 2 + (W > 700 ? 70 : 20));
    const rowS = Math.min(1.1, (W - 40) / 5 / 218), step = 218 * rowS; G = { wide, rs, ws, wx, wy, rowS, step, rx: wide ? Math.min(W - 250, W / 2 + 330) : W / 2, ry: wide ? H * 0.53 : H - 208 * rs - 22 }; draw();
  }
  function draw() {
    const r = film.getBoundingClientRect(); const p = clamp(-r.top / (r.height - H)); const g = G; const a = ease(seg(p, 0.06, 0.24)), b = ease(seg(p, 0.36, 0.56)), c = ease(seg(p, 0.66, 0.88));
    say.style.opacity = 1 - seg(p, 0.03, 0.12); say.style.visibility = p > 0.12 ? 'hidden' : ''; say.style.marginTop = -seg(p, 0.02, 0.14) * 70 + 'px';
    const show = (el, i, o) => { el.style.opacity = Math.min(seg(p, i, i + 0.05), 1 - seg(p, o, o + 0.05)); el.style.transform = `translateY(${(1 - seg(p, i, i + 0.07)) * 30}px)`; }; show(caps[0], 0.16, 0.34); show(caps[1], 0.44, 0.63); show(caps[2], 0.82, 2);
    const co = Math.min(seg(p, 0.16, 0.24), 1 - seg(p, 0.34, 0.42)) * (g.wide ? 1 : 0.0); codeL.style.opacity = codeR.style.opacity = co; codeL.style.transform = `translate(${Math.max(24, W / 2 - 590) - (1 - a) * 80}px,${H * 0.5 - 70}px)`; codeR.style.transform = `translate(${Math.min(W - 330, W / 2 + 270) + (1 - a) * 80}px,${H * 0.5 - 70}px)`;
    units.forEach((u, i) => {
      const k = i - 2, d = ease(clamp(b * 1.6 - i * 0.15)); const x0 = mix(g.rx, W / 2, a), y0 = mix(g.ry, H * 0.6, a) + k * 84 * mix(g.rs, g.wide ? Math.min(g.rs, (H * 0.74) / 430) * 0.94 : g.rs, a); const x1 = W / 2 + k * g.step, y1 = H * 0.54; const x2 = g.wx + (CARD[i] + CW / 2) * g.ws, y2 = g.wy + (CY + 62) * g.ws; const s2 = g.ws * CW / 204;
      const x = mix(mix(x0, x1, d), x2, c), y = mix(mix(y0, y1, d) - Math.sin(d * Math.PI) * 40, y2, c), s = mix(mix(mix(g.rs, g.wide ? Math.min(g.rs, (H * 0.74) / 430) * 0.94 : g.rs, a) * mix(1, 0.62, seg(d, 0, 0.5)), g.rowS, seg(d, 0.5, 1)), s2, c); const ry = (1 - a) * -26, rx = (1 - a) * 9;
      u.style.transform = `translate(${x - 102}px,${y - 62}px) scale(${s}) rotateX(${rx + d * 180}deg) rotateY(${ry}deg)`; u.style.zIndex = d > 0 && d < 1 ? 3 : 2;
    });
    win.style.opacity = seg(p, 0.64, 0.74); win.style.transform = `translate(${g.wx}px,${g.wy + (1 - c) * 160}px) scale(${g.ws})`;
  }
  if (calm) { film.style.height = 'auto'; } measure(); addEventListener('resize', measure); let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; const r = film.getBoundingClientRect(); if (r.bottom > -50) draw(); }); }, { passive: true });
  /* Reveal, and pause anything off screen */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('.rv,.cells').forEach((e) => io.observe(e)); const po = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting))); $$('#film,.f').forEach((e) => po.observe(e));
  /* Live demo */
  const view = $('#view'); $('#play').onclick = () => { const f = document.createElement('iframe'); f.src = '/demo/'; f.title = 'Servolder Demo'; view.replaceChildren(f); const fit = () => { const small = view.clientWidth < 620; const w = small ? 940 : 1280, h = w * 800 / 1280; f.style.width = w + 'px'; f.style.height = h + 'px'; f.style.transform = `scale(${view.clientWidth / w})`; }; fit(); new ResizeObserver(fit).observe(view); f.onload = () => setTimeout(() => f.contentWindow?.postMessage('start', location.origin), 1500); };
  /* Typing terminal */
  const tm = $('#tm'), L = [['$ mkdir gallery', 'Folder "gallery" appears above'], ['$ npm run build', 'Done in 3.1s'], ['$ systemctl reload nginx', 'Your website is updated']];
  const full = () => { tm.innerHTML = L.slice(0, 2).map(([a, b]) => `<b>${a}</b>\n${b}`).join('\n'); }; if (calm) full(); else (async () => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); const live = () => !tm.closest('.f').classList.contains('off') && !document.hidden; for (;;) { let done = ''; for (const [a, b] of L) { for (let i = 0; i <= a.length; i++) { while (!live()) await w(400); tm.innerHTML = `${done}<b>${a.slice(0, i)}</b><span class="cu"></span>`; await w(52); } await w(350); done += `<b>${a}</b>\n${b}\n`; tm.innerHTML = done + '<span class="cu"></span>'; await w(1100); } await w(1800); } })();
  const fl = $('#flip'); let on = false; if (calm) fl.classList.add('on'); else setInterval(() => { if (!fl.closest('.f').classList.contains('off')) { on = !on; fl.classList.toggle('on', on); } }, 2600);
})();
