/* Novogodišnja tema (crvena, pahulje, 3 predložene korice). Isključivanje: obrisati red sa theme-ny.js (i theme-ny.css) u index.html,
   ili za proveru otvoriti sajt sa ?tema=obicna. */
(function () {
  if (/[?&]tema=obicna\b/.test(location.search)) return;
  const PICKS = ['ybyearbook', 'ski6', 'ybfamily']; // 3 predložene korice: levo, sredina, desno
  const START = 'ski6'; // već izabrana (u sredini)
  const TT = window.TT, APP = window.TTApp;
  if (!TT || !APP) return;
  document.body.classList.add('ny');

  // desna strana prve stranice
  const hero = document.querySelector('#step-1 .hero');
  const covers = PICKS.map((id) => TT.COVERS.find((c) => c.id === id)).filter(Boolean);
  if (hero && covers.length) {
    const box = document.createElement('div');
    box.className = 'ny-hero';
    // šestokraka pahulja: krug u sredini, razgranati kraci i "listići" između njih
    const arm = '<path d="M0-27V-180M0-76L-51-127M0-76L51-127M0-129L-26-155M0-129L26-155"/><path class="k" d="M-12-60L-14-90Q0-110 14-90L12-60Q0-44-12-60Z" transform="rotate(30)"/>';
    const flake = `<svg viewBox="-190 -190 380 380" aria-hidden="true"><circle r="25"/>${[0, 60, 120, 180, 240, 300].map((d) => `<g transform="rotate(${d})">${arm}</g>`).join('')}</svg>`;
    box.innerHTML = `<i class="ny-flake f1">${flake}</i><i class="ny-flake f2">${flake}</i><i class="ny-flake f3">${flake}</i>
      <h2 class="ny-title">Tvoja 2026. u jednoj knjizi</h2>
      <p class="ny-sub">Najlepši poklon za praznike.<br>Izaberi koricu i ubaci svoje fotografije.</p>
      <div class="ny-picks" role="radiogroup" aria-label="Novogodišnje korice">${covers.map((c) => `<button type="button" class="ny-pick" role="radio" data-id="${c.id}" aria-label="${c.name}">${book3d(c)}<span class="ny-name">${c.name}</span></button>`).join('')}</div>`;
    hero.appendChild(box);
    // 3D knjige: širina knjige u px (za dubinu i bočnu stranu)
    const fitBooks = () => box.querySelectorAll('.ny-bk').forEach((el) => el.style.setProperty('--w', el.clientWidth + 'px'));
    fitBooks();
    if (window.ResizeObserver) new ResizeObserver(fitBooks).observe(box);
    const snow = document.createElement('canvas');
    snow.className = 'ny-snow';
    hero.insertBefore(snow, hero.firstChild);
    startSnow(snow, hero);

    box.addEventListener('click', (e) => {
      const p = e.target.closest('.ny-pick');
      if (p) { APP.pickCover(p.dataset.id); p.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }
    });
    const sync = () => {
      const on = APP.picked();
      box.querySelectorAll('.ny-pick').forEach((b) => { b.classList.toggle('on', b.dataset.id === on); b.setAttribute('aria-checked', b.dataset.id === on); });
    };
    document.addEventListener('tt:featured', sync);
    // prva korica je odmah izabrana (ako kupac još nije ništa upisao)
    if (!APP.picked() && !document.getElementById('fDest').value.trim()) APP.pickCover((covers.find((c) => c.id === START) || covers[0]).id);
    sync();
    // na telefonu korice su u nizu koji se prevlači: izabrana stoji na sredini
    const center = () => { const on = box.querySelector('.ny-pick.on'), row = box.querySelector('.ny-picks'); if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; };
    requestAnimationFrame(center);
    let lastW = window.innerWidth;
    window.addEventListener('resize', () => { if (window.innerWidth !== lastW) { lastW = window.innerWidth; requestAnimationFrame(center); } });
  }

  // korica kao prava knjiga: prednja strana, bočna strana sa natpisom, listovi
  function book3d(c) {
    let ft = {};
    if (c.photo && window.TTP) ft = Object.assign({ up: false }, TTP.backFont(c));
    else if (c.fig) { const t = c.fig.T.find((x) => x.r === 't') || {}; ft = { ff: t.f ? `'${t.f}', Georgia, serif` : "Raleway, 'Helvetica Neue', Arial, sans-serif", fw: t.wt || 800, up: true }; }
    const spine = TT.spineSVG(c, { bg: c.bg, ink: c.ink, text: c.title || c.name, year: '', ff: ft.ff, fw: ft.fw, up: ft.up });
    return `<span class="ny-bk"><span class="ny-b3"><span class="face f-front" style="background:${c.bg}">${TT.coverSVG(c, {})}</span><span class="face f-spine" style="background:${c.bg}">${spine}</span><span class="face f-edge"></span><span class="face f-top"></span><span class="face f-bottom"></span><span class="face f-back" style="background:${c.bg}"></span></span></span>`;
  }

  // pahulje po celom sajtu (iznad svega, ne smetaju kliku)
  const all = document.createElement('canvas');
  all.className = 'ny-snow-all';
  document.body.appendChild(all);
  startSnow(all, document.documentElement, { color: '214,40,57', alpha: 0.22, dens: 26000, max: 45 });

  // pahulje (lagane; bez animacije kad je u sistemu uključeno "smanji pokrete")
  function startSnow(cv, host, o = {}) {
    const g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, flakes = [];
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      if (host === document.documentElement) { W = innerWidth; H = innerHeight; } else { const r = host.getBoundingClientRect(); W = r.width; H = r.height; } cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(o.max || 90, (W * H) / (o.dens || 9000)));
      flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2.4, s: 0.25 + Math.random() * 0.7, w: Math.random() * 6.28, a: (o.alpha || 0.6) * (0.5 + Math.random() * 0.5) }));
    };
    const draw = () => {
      g.clearRect(0, 0, W, H);
      flakes.forEach((f) => {
        if (!still) { f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.35; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } }
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.283); g.fillStyle = `rgba(${o.color || '255,255,255'},${f.a})`; g.fill();
      });
      if (!still && document.body.contains(cv)) requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener('resize', () => { size(); if (still) draw(); });
    if (window.ResizeObserver) new ResizeObserver(() => { size(); if (still) draw(); }).observe(host);
  }
})();
