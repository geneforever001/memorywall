/* 로고의 DNA 나선. 가운데 선을 지나면 같은 나선이 화면의 점(디지털)으로 바뀐다. */
(() => {
  const GREEN = '#84bb3b', YELLOW = '#fcbf27';
  const BACK = [126, 135, 208], FRONT = [255, 255, 255];
  const TURN = Math.PI * 2;

  const shade = (z) => {
    const k = Math.min(1, Math.max(0, z * .62 + .5));
    return `rgb(${BACK.map((b, i) => Math.round(b + (FRONT[i] - b) * k)).join(',')})`;
  };

  // 매끈한 나선 한 장. 작은 판에 그대로 줄여 그리면 점 그림의 밑그림이 된다.
  function strand(ctx, s, phase, bar) {
    const { amp, wave, half } = s;
    const k = TURN / wave;
    const at = (x) => x * k + phase;
    const ink = (side) => {
      const g = ctx.createLinearGradient(-half, 0, half, 0);
      const n = Math.ceil(half * 2 / wave * 16);
      for (let i = 0; i <= n; i++) g.addColorStop(i / n, shade(side * Math.cos(at(half * (2 * i / n - 1)))));
      return g;
    };
    const inks = { 1: ink(1), '-1': ink(-1) };
    const ribbon = (side, from, to) => {
      const n = 30, over = [], under = [];
      for (let i = 0; i <= n; i++) {
        const turn = from + (to - from) * i / n, x = (turn - phase) / k;
        const y = side * amp * Math.sin(turn), slope = side * amp * Math.cos(turn) * k;
        const thick = amp * (.1075 + side * Math.cos(turn) * .0175) / Math.hypot(1, slope);
        over.push([x - slope * thick, y + thick]);
        under.unshift([x + slope * thick, y - thick]);
      }
      ctx.fillStyle = inks[side];
      ctx.beginPath();
      over.concat(under).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.fill();
    };
    // 한쪽 가닥은 반 바퀴마다 앞뒤가 바뀐다.
    const layer = (front) => {
      const low = Math.floor(at(-half) / Math.PI - .5), high = Math.ceil(at(half) / Math.PI - .5);
      for (let m = low; m < high; m++) {
        const side = (m % 2 === 0) === front ? -1 : 1;
        ribbon(side, (m + .5) * Math.PI - .04, (m + 1.5) * Math.PI + .04);
      }
    };
    layer(false);

    const gap = TURN / 10, w = Math.max(amp * .2, bar || 0);
    const first = Math.ceil(at(-half) / gap), last = Math.floor(at(half) / gap);
    for (let j = first; j <= last; j++) {
      const tall = amp * Math.sin((j + .5) * gap);
      if (Math.abs(tall) < amp * .42) continue;
      const x = ((j + .5) * gap - phase) / TURN * wave;
      const end = tall - Math.sign(tall) * amp * .09;
      const odd = ((j % 2) + 2) % 2;
      ctx.fillStyle = odd ? GREEN : YELLOW;
      ctx.fillRect(x - w / 2, Math.min(0, end), w, Math.abs(end));
      ctx.fillStyle = odd ? YELLOW : GREEN;
      ctx.fillRect(x - w / 2, Math.min(0, -end), w, Math.abs(end));
    }
    layer(true);
  }

  const noise = (a, b) => {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };

  function paint(ctx, small, W, H, phase, o) {
    const s = { amp: o.amp, wave: o.amp * 5.1, half: W * .62 };
    const cut = W * o.cut, cell = o.cell;
    ctx.clearRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, cut, H);
    ctx.clip();
    ctx.translate(W / 2, o.y);
    ctx.rotate(-o.tilt);
    strand(ctx, s, phase);
    ctx.restore();

    const cols = Math.ceil((W - cut) / cell) + 1, rows = Math.ceil(H / cell);
    const c = small.canvas;
    if (c.width !== cols || c.height !== rows) { c.width = cols; c.height = rows; }
    small.setTransform(1, 0, 0, 1, 0, 0);
    small.clearRect(0, 0, cols, rows);
    small.setTransform(1 / cell, 0, 0, 1 / cell, -cut / cell, 0);
    small.translate(W / 2, o.y);
    small.rotate(-o.tilt);
    strand(small, s, phase, cell * 1.9);
    const px = small.getImageData(0, 0, cols, rows).data;
    const dot = cell * .78;
    for (let r = 0; r < rows; r++) {
      for (let q = 0; q < cols; q++) {
        const i = (r * cols + q) * 4, a = px[i + 3] / 255;
        if (a < .22) continue;
        const far = q / cols;
        if (noise(q, r) < (far - .62) * 1.7) continue;
        ctx.globalAlpha = Math.min(1, a * 1.15);
        ctx.fillStyle = `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`;
        ctx.fillRect(cut + q * cell + (cell - dot), r * cell + (cell - dot) / 2, dot, dot);
      }
    }
    ctx.globalAlpha = 1;

    const reach = o.amp * 1.75, mid = o.y - (cut - W / 2) * Math.tan(o.tilt);
    const line = ctx.createLinearGradient(0, mid - reach, 0, mid + reach);
    line.addColorStop(0, 'rgba(255,255,255,0)');
    line.addColorStop(.3, 'rgba(255,255,255,.95)');
    line.addColorStop(.7, 'rgba(255,255,255,.95)');
    line.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = line;
    ctx.fillRect(cut - 1, mid - reach, 2, reach * 2);
  }

  function start(canvas) {
    const ctx = canvas.getContext('2d');
    const small = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!ctx || !small) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || canvas.dataset.helix === 'still';
    let W = 0, H = 0, o = null, seen = true, last = 0, phase = .55;

    const draw = () => { if (o) paint(ctx, small, W, H, phase, o); };
    const size = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      if (!W || !H) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      // 로고 아래와 이름 위 사이에 꼭 맞는 크기와 높이를 잡는다.
      const tilt = .13, box = canvas.getBoundingClientRect();
      const face = canvas.closest('.face');
      const logo = face && face.querySelector('.logo') ? face.querySelector('.logo').getBoundingClientRect() : null;
      const under = logo ? logo.bottom - box.top : H * .2, beside = logo ? logo.right - box.left : W * .25;
      const amp = Math.max(18, Math.min(W * .132, (H - under - 16 - beside * tilt) / 2.22));
      const high = under + 6 + 1.11 * amp - (W / 2 - beside) * tilt, low = H - 10 - W / 2 * tilt - 1.11 * amp;
      o = { amp, y: (high + low) / 2, tilt, cut: .52, cell: Math.max(4, Math.round(amp * .135)) };
      draw();
    };
    const tick = (now) => {
      if (seen && !document.hidden && now - last > 32) {
        phase -= Math.min(now - last, 100) / 1000 * .3;
        last = now;
        draw();
      }
      requestAnimationFrame(tick);
    };
    size();
    window.addEventListener('resize', size);
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(canvas);
    if (still) return;
    if ('IntersectionObserver' in window) new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(canvas);
    requestAnimationFrame(tick);
  }

  document.querySelectorAll('[data-helix]').forEach(start);
})();
