// ============================================================
// Field Notes — 4A "Curled Breaking Surf" Background Wave
// Deterministic SVG generator ported from slide-design-system
// (v1.5.0-5k). Tapers dot size and opacity smoothly to zero
// before the bottom edge so it dissolves naturally into the page.
// ============================================================
(function () {
  const h = React.createElement;

  const WAVE_COLORS = {
    blue: 'var(--blue)',
    yellow: 'var(--yellow)',
    teal: 'var(--teal)',
    orange: 'var(--orange)',
    purple: 'var(--purple)',
  };

  const WAVE_CACHE = Object.create(null);

  function generateWaveDots(seed = 95, colors = ['blue', 'blue', 'yellow', 'teal']) {
    const seedVal = Number.isFinite(seed) ? (seed >>> 0) : 95;
    const palette = Array.isArray(colors) && colors.length ? colors : ['blue', 'blue', 'yellow', 'teal'];
    const cacheKey = `${palette.join(',')}:${seedVal}`;
    if (WAVE_CACHE[cacheKey]) return WAVE_CACHE[cacheKey];

    let s = (seedVal || 95) >>> 0;
    const rand = () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
    rand(); rand(); rand();

    const halton = (idx, base) => {
      let f = 1, r = 0, i = idx;
      while (i > 0) { f /= base; r += f * (i % base); i = Math.floor(i / base); }
      return r;
    };
    const inFrame = (x, y) => x >= -28 && x <= 3868 && y >= -28 && y <= 2120;
    const stokes = (th, sk = 0.64) => Math.sin(th + sk * Math.sin(th));
    const smoothstep = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };
    const edgeFade = (y) => 1 - smoothstep(1480, 2110, y);

    const isDefault = seedVal === 95;
    const jitter = (amp) => (isDefault ? 0 : (rand() - 0.5) * 2 * amp);

    const p0 = { x: 980 + jitter(280), y: 2240 };
    const p1 = { x: 1960 + jitter(240), y: 1840 + jitter(150) };
    const p2 = { x: 2880 + jitter(220), y: 1240 + jitter(190) };
    const p3 = { x: 3940, y: 280 + jitter(210) };
    const corner = { x: 3960, y: 2260 };

    const ridges = [
      Math.max(0.12, Math.min(0.32, 0.22 + jitter(0.07))),
      Math.max(0.42, Math.min(0.66, 0.54 + jitter(0.08))),
      Math.max(0.75, Math.min(0.92, 0.85 + jitter(0.06))),
    ];
    const bands = 20;
    const waveCycles = 2.1 + jitter(0.45);
    const waveAmp = 115 + jitter(28);
    const skew = 0.64 + jitter(0.16);
    const curlShear = 0.52 + jitter(0.12);
    const phaseBase = isDefault ? 0 : rand() * Math.PI * 2;
    const haltonOffset = isDefault ? 0 : Math.floor(rand() * 400);

    const ridgeAnchors = ridges.map((_, rIdx) => {
      const count = rIdx === 1 && rand() > 0.45 ? 2 : 1;
      const anchors = [];
      for (let k = 0; k < count; k++) {
        const baseU = 0.22 + rand() * 0.62;
        const colorKey = k === 0 && rIdx === 0
          ? palette[0]
          : palette[Math.floor(rand() * palette.length)];
        anchors.push({ u: baseU, fill: WAVE_COLORS[colorKey] || 'var(--blue)' });
      }
      return anchors;
    });

    const dots = [];

    for (let b = 0; b < bands; b++) {
      const tIn = b / (bands - 1);
      const reach = Math.pow(tIn, 1.05);
      let ridgeBoost = 0, activeRidge = -1;
      ridges.forEach((rp, idx) => {
        const d = Math.abs(tIn - rp);
        const peak = Math.exp(-(d * d) / 0.0085);
        if (peak > ridgeBoost) { ridgeBoost = peak; activeRidge = idx; }
      });
      const cornerWeight = 0.24 + 0.76 * Math.pow(tIn, 0.88);
      const pts = Math.max(20, Math.round(48 * (1.06 - tIn * 0.38)));
      const bandCycles = waveCycles * (0.95 - tIn * 0.22);
      const phase = phaseBase + b * 0.48 + Math.sin(b * 0.65 + phaseBase) * 0.32;

      const activeAnchors =
        ridgeBoost > 0.82 && activeRidge >= 0
          ? ridgeAnchors[activeRidge].map((a) => ({ idx: Math.round(pts * a.u), fill: a.fill }))
          : [];

      for (let i = 0; i <= pts; i++) {
        const uRaw = i / pts;
        const u = Math.min(1, Math.max(0, uRaw + Math.sin(uRaw * Math.PI * 2 + b * 0.55 + phaseBase) * 0.014));
        const mt = 1 - u, mt2 = mt * mt, t2 = u * u;
        const px = mt2 * mt * p0.x + 3 * mt2 * u * p1.x + 3 * mt * t2 * p2.x + t2 * u * p3.x;
        const py = mt2 * mt * p0.y + 3 * mt2 * u * p1.y + 3 * mt * t2 * p2.y + t2 * u * p3.y;
        const tx = 3 * mt2 * (p1.x - p0.x) + 6 * mt * u * (p2.x - p1.x) + 3 * t2 * (p3.x - p2.x);
        const ty = 3 * mt2 * (p1.y - p0.y) + 6 * mt * u * (p2.y - p1.y) + 3 * t2 * (p3.y - p2.y);
        const tLen = Math.hypot(tx, ty) || 1;
        const utx = tx / tLen, uty = ty / tLen;
        const vx = corner.x - px, vy = corner.y - py;
        const vLen = Math.hypot(vx, vy) || 1;
        const ux = vx / vLen, uy = vy / vLen;

        const env = Math.sin(u * Math.PI);
        const theta = u * Math.PI * bandCycles + phase;
        const sec = Math.sin(u * Math.PI * (bandCycles * 2.1) - phase * 0.7) * 0.22;
        const waveDisp = (stokes(theta, skew) + sec) * waveAmp * (1 - tIn * 0.32) * env;
        const tangentCurl = stokes(theta, skew) * curlShear * waveAmp * (0.45 + 0.45 * (1 - tIn)) * env;

        const x = px + vx * reach + utx * (tangentCurl + (rand() - 0.5) * 32) - ux * (waveDisp + (rand() - 0.5) * 26);
        const y = py + vy * reach + uty * (tangentCurl + (rand() - 0.5) * 32) - uy * (waveDisp + (rand() - 0.5) * 26);
        if (!inFrame(x, y)) continue;
        const fadeY = edgeFade(y);
        if (fadeY <= 0.02) continue;

        const borderProx = Math.max(Math.min(1, Math.max(0, (x - 2450) / 1390)), Math.min(1, Math.max(0, (y - 1400) / 760)));
        const crestMod = 0.76 + 0.24 * (stokes(theta, skew) * 0.5 + 0.5);
        const baseR = Math.max(1.2, 1.3 + cornerWeight * 3.9 * crestMod + ridgeBoost * (1.8 + cornerWeight * 5.6) * (0.65 + 0.35 * borderProx) + (rand() - 0.5) * 0.85);
        const r = baseR * (0.18 + 0.82 * Math.pow(fadeY, 0.85));
        const op = Math.min(0.95, 0.22 + cornerWeight * 0.44 + ridgeBoost * 0.32) * fadeY;
        const colored = activeAnchors.find((a) => a.idx === i);
        dots.push({
          cx: +x.toFixed(1),
          cy: +y.toFixed(1),
          r: +(colored ? r * 1.2 : r).toFixed(1),
          fill: colored ? colored.fill : 'var(--fg-3)',
          op: +(colored ? 0.94 * fadeY : op).toFixed(2),
        });
      }
    }

    for (let i = 1; i <= 200; i++) {
      const hIdx = i + haltonOffset;
      const u = 0.04 + halton(hIdx, 2) * 0.92, v = halton(hIdx, 3);
      const mt = 1 - u, mt2 = mt * mt, t2 = u * u;
      const px = mt2 * mt * p0.x + 3 * mt2 * u * p1.x + 3 * mt * t2 * p2.x + t2 * u * p3.x;
      const py = mt2 * mt * p0.y + 3 * mt2 * u * p1.y + 3 * mt * t2 * p2.y + t2 * u * p3.y;
      const tx = 3 * mt2 * (p1.x - p0.x) + 6 * mt * u * (p2.x - p1.x) + 3 * t2 * (p3.x - p2.x);
      const ty = 3 * mt2 * (p1.y - p0.y) + 6 * mt * u * (p2.y - p1.y) + 3 * t2 * (p3.y - p2.y);
      const tLen = Math.hypot(tx, ty) || 1;
      const vx = corner.x - px, vy = corner.y - py, vLen = Math.hypot(vx, vy) || 1;
      const crestWave = stokes(u * Math.PI * waveCycles * 0.9 + phaseBase, skew) * waveAmp * 0.65 * Math.sin(u * Math.PI);
      const lift = Math.pow(v, 1.55) * 500 * (0.45 + 0.55 * Math.sin(u * Math.PI)) - crestWave;
      const drift = (halton(hIdx, 5) - 0.5) * 100;
      const x = px - (vx / vLen) * lift + (tx / tLen) * drift;
      const y = py - (vy / vLen) * lift + (ty / tLen) * drift;
      if (!inFrame(x, y)) continue;
      const fadeY = edgeFade(y);
      if (fadeY <= 0.02) continue;
      const fade = Math.max(0, 1 - Math.max(0, lift) / 500);
      dots.push({
        cx: +x.toFixed(1),
        cy: +y.toFixed(1),
        r: +((1.2 + fade * 2.4) * (0.2 + 0.8 * fadeY)).toFixed(1),
        fill: 'var(--fg-3)',
        op: +((0.14 + fade * 0.32) * fadeY).toFixed(2),
      });
    }

    WAVE_CACHE[cacheKey] = dots;
    return dots;
  }

  function FieldNotesWave({ seed = 95, colors }) {
    const dots = React.useMemo(() => generateWaveDots(seed, colors), [seed, colors]);
    return h(
      'svg',
      {
        className: 'slide-bg-wave',
        viewBox: '0 0 3840 2160',
        preserveAspectRatio: 'xMaxYMax slice',
        fill: 'none',
        'aria-hidden': 'true',
      },
      dots.map((d, i) => h('circle', { key: i, cx: d.cx, cy: d.cy, r: d.r, fill: d.fill, fillOpacity: d.op }))
    );
  }

  window.FieldNotesWave = FieldNotesWave;
})();
