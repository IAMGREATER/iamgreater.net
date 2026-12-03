/* 3D Wireframe Polyhedra Background & Mini-Card Solids Engine */
(function () {
  const PHI = (1 + Math.sqrt(5)) / 2;

  function normVerts(verts) {
    return verts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z) || 1;
      return [x / len, y / len, z / len];
    });
  }

  function edgesByDist(verts, targetDist, tol = 0.08) {
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2]
        );
        if (Math.abs(d - targetDist) < tol) edges.push([i, j]);
      }
    }
    return edges;
  }

  const SH_ICO_V = normVerts([
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
  ]);
  const SH_ICO_E = edgesByDist(SH_ICO_V, 2 / Math.hypot(1, PHI));

  const SH_OCT_V = normVerts([
    [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]
  ]);
  const SH_OCT_E = edgesByDist(SH_OCT_V, Math.SQRT2);

  const SH_CUBE_V = normVerts([
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
  ]);
  const SH_CUBE_E = edgesByDist(SH_CUBE_V, 2 / Math.sqrt(3));

  const SH_TET_V = normVerts([
    [1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]
  ]);
  const SH_TET_E = edgesByDist(SH_TET_V, Math.sqrt(8 / 3));

  const SH_PRISM_V = normVerts([
    [-0.55, -1.0, -0.55], [0.55, -1.0, -0.55], [0.55, 1.0, -0.55], [-0.55, 1.0, -0.55],
    [-0.55, -1.0, 0.55], [0.55, -1.0, 0.55], [0.55, 1.0, 0.55], [-0.55, 1.0, 0.55]
  ]);
  const SH_PRISM_E = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];

  const SH_DODEC_V = normVerts([
    [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
    [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],
    [0,-1/PHI,PHI],[0,1/PHI,PHI],[0,-1/PHI,-PHI],[0,1/PHI,-PHI],
    [-1/PHI,PHI,0],[1/PHI,PHI,0],[-1/PHI,-PHI,0],[1/PHI,-PHI,0],
    [PHI,0,-1/PHI],[PHI,0,1/PHI],[-PHI,0,-1/PHI],[-PHI,0,1/PHI]
  ]);
  const SH_DODEC_E = edgesByDist(SH_DODEC_V, 2 / (PHI * Math.sqrt(3)), 0.08);

  const SHAPES = {
    icosahedron: { v: SH_ICO_V, e: SH_ICO_E },
    octahedron:  { v: SH_OCT_V, e: SH_OCT_E },
    cube:        { v: SH_CUBE_V, e: SH_CUBE_E },
    tetrahedron: { v: SH_TET_V, e: SH_TET_E },
    prism:       { v: SH_PRISM_V, e: SH_PRISM_E },
    dodecahedron:{ v: SH_DODEC_V, e: SH_DODEC_E }
  };

  function rotatePoint([x, y, z], ax, ay, az) {
    let y1 = y * Math.cos(ax) - z * Math.sin(ax);
    let z1 = y * Math.sin(ax) + z * Math.cos(ax);
    let x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
    let z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
    let x3 = x2 * Math.cos(az) - y1 * Math.sin(az);
    let y3 = x2 * Math.sin(az) + y1 * Math.cos(az);
    return [x3, y3, z2];
  }

  function drawPolyhedron(ctx, shapeName, cx, cy, r, ax, ay, az, opts = {}) {
    const shape = SHAPES[shapeName] || SHAPES.icosahedron;
    const pts = shape.v.map(v => {
      const [rx, ry, rz] = rotatePoint(v, ax, ay, az);
      const perspective = 3.6 / (3.6 - rz * 0.85);
      return [cx + rx * r * perspective, cy + ry * r * perspective, rz];
    });

    const stroke = opts.stroke || 'rgba(23, 22, 27, 0.22)';
    const backStroke = opts.backStroke || stroke;
    const lw = opts.lineWidth || 1;

    ctx.save();
    if (opts.dashedBack !== false) {
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = backStroke;
      ctx.lineWidth = Math.max(0.6, lw * 0.75);
      ctx.globalAlpha = opts.backAlpha ?? 0.45;
      for (const [a, b] of shape.e) {
        if ((pts[a][2] + pts[b][2]) * 0.5 < 0) {
          ctx.moveTo(pts[a][0], pts[a][1]);
          ctx.lineTo(pts[b][0], pts[b][1]);
        }
      }
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.setLineDash([]);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.globalAlpha = opts.frontAlpha ?? 1;
    for (const [a, b] of shape.e) {
      if (opts.dashedBack === false || (pts[a][2] + pts[b][2]) * 0.5 >= 0) {
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
      }
    }
    ctx.stroke();

    if (opts.dots) {
      ctx.globalAlpha = opts.dotAlpha ?? 1;
      ctx.fillStyle = opts.dotColor || '#ed4229';
      const dr = opts.dotRadius || 2.4;
      for (const [px, py, pz] of pts) {
        if (opts.allDots || pz >= -0.25) {
          ctx.beginPath();
          ctx.arc(px, py, dr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  const AMBIENT = [
    { shape: 'dodecahedron', x: 0.08, y: 0.22, r: 0.042, ax: 0.4, ay: 0.2, az: 0.1, rx: 0.18, ry: 0.24, rz: 0.05, alpha: 0.14 },
    { shape: 'octahedron',   x: 0.44, y: 0.13, r: 0.058, ax: 0.8, ay: 0.5, az: 0.2, rx: 0.12, ry: 0.20, rz: 0.07, alpha: 0.20 },
    { shape: 'tetrahedron',  x: 0.55, y: 0.11, r: 0.040, ax: 0.3, ay: 1.1, az: 0.4, rx: 0.22, ry: 0.15, rz: 0.08, alpha: 0.22, dots: true },
    { shape: 'cube',         x: 0.64, y: 0.17, r: 0.016, ax: 0.5, ay: 0.7, az: 0.1, rx: 0.30, ry: 0.22, rz: 0.11, alpha: 0.26, color: '#ed4229' },
    { shape: 'prism',        x: 0.78, y: 0.18, r: 0.052, ax: 0.6, ay: 0.3, az: 0.5, rx: 0.14, ry: 0.18, rz: 0.06, alpha: 0.13 },
    { shape: 'icosahedron',  x: 0.73, y: 0.02, r: 0.050, ax: 0.2, ay: 0.9, az: 0.3, rx: 0.16, ry: 0.21, rz: 0.05, alpha: 0.20 },
    { shape: 'dodecahedron', x: 0.10, y: 0.76, r: 0.022, ax: 0.9, ay: 0.4, az: 0.2, rx: 0.24, ry: 0.19, rz: 0.09, alpha: 0.36, color: '#165b48' },
    { shape: 'tetrahedron',  x: 0.79, y: 0.79, r: 0.016, ax: 1.1, ay: 0.2, az: 0.6, rx: 0.26, ry: 0.28, rz: 0.12, alpha: 0.22 },
    { shape: 'octahedron',   x: 0.53, y: 0.95, r: 0.036, ax: 0.5, ay: 0.8, az: 0.1, rx: 0.17, ry: 0.20, rz: 0.07, alpha: 0.18 },
    { shape: 'cube',         x: 0.19, y: 0.46, r: 0.038, ax: 0.4, ay: 0.6, az: 0.3, rx: 0.15, ry: 0.19, rz: 0.06, alpha: 0.11 },
    { shape: 'icosahedron',  x: 0.91, y: 0.35, r: 0.030, ax: 0.7, ay: 0.3, az: 0.2, rx: 0.20, ry: 0.16, rz: 0.08, alpha: 0.14 },
    { shape: 'tetrahedron',  x: 0.28, y: 0.87, r: 0.034, ax: 0.2, ay: 0.5, az: 0.9, rx: 0.19, ry: 0.23, rz: 0.09, alpha: 0.15, color: '#ed4229' }
  ];

  const state = {
    mode: 'polyhedra',
    slideIndex: 1,
    t0: performance.now(),
    canvas: null,
    ctx: null,
    miniList: []
  };

  function renderBg(now) {
    const canvas = state.canvas;
    const ctx = state.ctx;
    if (!canvas || !ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const t = (now - state.t0) * 0.001;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Hide wireframe polyhedra on full-bleed Frutiger Aero (S04) & Corporate Memphis (S05, S06)
    const isThemed = [4, 5, 6].includes(state.slideIndex);
    if (!isThemed) {
      if (state.mode === 'grid') {
        ctx.strokeStyle = 'rgba(23, 22, 27, 0.055)';
        ctx.lineWidth = 1;
        const step = 48;
        ctx.beginPath();
        for (let x = 0; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
        for (let y = 0; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
        ctx.stroke();
      } else if (state.mode === 'dots') {
        ctx.fillStyle = 'rgba(23, 22, 27, 0.12)';
        const step = 28;
        for (let x = 14; x < w; x += step) {
          for (let y = 14; y < h; y += step) {
            ctx.fillRect(x, y, 1.5, 1.5);
          }
        }
      } else if (state.mode === 'polyhedra') {
        // Subtle architectural projection hairlines on Hero Slide 1
        if (state.slideIndex === 1) {
          ctx.save();
          ctx.strokeStyle = 'rgba(23, 22, 27, 0.10)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(w * 0.62, 0);
          ctx.lineTo(w * 0.87, h);
          ctx.moveTo(0, h * 0.84);
          ctx.lineTo(w, h * 0.68);
          ctx.stroke();
          ctx.restore();
        }

        // Slide 13 architectural vertical blueprint grid lines
        if (state.slideIndex === 13) {
          ctx.save();
          ctx.strokeStyle = 'rgba(23, 22, 27, 0.04)';
          ctx.lineWidth = 1;
          const cols = 12;
          ctx.beginPath();
          for (let i = 1; i < cols; i++) {
            const x = (w / cols) * i;
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
          }
          ctx.stroke();
          ctx.restore();
        }

        for (const b of AMBIENT) {
          const px = ((b.x + Math.sin(t * 0.18 + b.ax) * 0.015) * w);
          const py = ((b.y + Math.cos(t * 0.15 + b.ay) * 0.015) * h);
          const rad = b.r * Math.min(w * 0.9, h * 1.45);
          const col = b.color || '#17161b';
          const rgba = col === '#ed4229'
            ? `rgba(237, 66, 41, ${b.alpha})`
            : col === '#165b48'
              ? `rgba(22, 91, 72, ${b.alpha})`
              : `rgba(23, 22, 27, ${b.alpha})`;
          drawPolyhedron(
            ctx, b.shape, px, py, rad,
            b.ax + t * b.rx, b.ay + t * b.ry, b.az + t * b.rz,
            { stroke: rgba, backStroke: rgba, backAlpha: 0.45, lineWidth: 0.95, dots: !!b.dots, dotRadius: 2.0, dotAlpha: 0.85 }
          );
        }

        if (state.slideIndex === 1) {
          drawPolyhedron(
            ctx, 'icosahedron', w * 0.815, h * 0.435, Math.min(w, h) * 0.255,
            0.35 + t * 0.14, 0.6 + t * 0.21, 0.15 + t * 0.06,
            { stroke: 'rgba(23, 22, 27, 0.72)', backStroke: 'rgba(23, 22, 27, 0.30)', backAlpha: 0.65, lineWidth: 1.15, dots: true, allDots: true, dotRadius: 2.6, dotColor: '#ed4229' }
          );
        }

        if (state.slideIndex === 13) {
          drawPolyhedron(
            ctx, 'octahedron', w * 0.84, h * 0.48, Math.min(w, h) * 0.21,
            0.42 + t * 0.16, 0.75 + t * 0.24, 0.1,
            { stroke: 'rgba(23, 22, 27, 0.68)', backStroke: 'rgba(23, 22, 27, 0.25)', backAlpha: 0.6, lineWidth: 1.1, dots: true, allDots: true, dotRadius: 2.6, dotColor: '#ed4229' }
          );
        }
      }
    }
    ctx.restore();

    for (const item of state.miniList) {
      const el = item.canvas;
      if (!el.isConnected) continue;
      const slideEl = el.closest('.slide');
      if (slideEl && !slideEl.classList.contains('is-active') && !slideEl.classList.contains('is-leaving')) {
        continue;
      }
      const mctx = item.ctx;
      const mw = el.width / (window.devicePixelRatio || 1);
      const mh = el.height / (window.devicePixelRatio || 1);
      mctx.save();
      mctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
      mctx.clearRect(0, 0, mw, mh);
      drawPolyhedron(
        mctx, item.shape, mw / 2, mh / 2, Math.min(mw, mh) * (item.scale || 0.38),
        item.seed + t * 0.38, item.seed * 1.4 + t * 0.52, t * 0.15,
        { stroke: 'rgba(23, 22, 27, 0.72)', backStroke: 'rgba(23, 22, 27, 0.25)', lineWidth: item.lineWidth || 1.0, dots: true, allDots: true, dotRadius: item.dotRadius || 2.1, dotColor: '#ed4229' }
      );
      mctx.restore();
    }

    requestAnimationFrame(renderBg);
  }

  function resizeCanvas() {
    if (!state.canvas) return;
    const dpr = window.devicePixelRatio || 1;
    state.canvas.width = Math.floor(window.innerWidth * dpr);
    state.canvas.height = Math.floor(window.innerHeight * dpr);
  }

  function registerMiniPolyhedra(root = document) {
    const dpr = window.devicePixelRatio || 1;
    state.miniList = state.miniList.filter(i => i.canvas.isConnected);
    root.querySelectorAll('canvas.mini-poly').forEach((c, idx) => {
      if (c.dataset.bound) return;
      c.dataset.bound = '1';
      const w = parseInt(c.getAttribute('width') || '44', 10);
      const h = parseInt(c.getAttribute('height') || '44', 10);
      c.style.width = w + 'px';
      c.style.height = h + 'px';
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      state.miniList.push({
        canvas: c,
        ctx: c.getContext('2d'),
        shape: c.dataset.shape || 'octahedron',
        scale: parseFloat(c.dataset.scale || '0.38'),
        dotRadius: parseFloat(c.dataset.dot || '2.0'),
        lineWidth: parseFloat(c.dataset.lw || '1.0'),
        seed: idx * 0.9 + 0.5
      });
    });
  }

  window.PolyBg = {
    init() {
      state.canvas = document.getElementById('bg-canvas');
      state.ctx = state.canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      requestAnimationFrame(renderBg);
    },
    setSlide(n) { state.slideIndex = n; },
    setMode(m) { state.mode = m; },
    getMode() { return state.mode; },
    registerMiniPolyhedra
  };
})();
