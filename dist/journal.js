(() => {
  const root = document.documentElement;
  const select = document.querySelector('#site-season');
  const current = ['winter', 'spring', 'summer', 'autumn'][Math.floor((new Date().getMonth() + 1) / 3) % 4];
  const label = current[0].toUpperCase() + current.slice(1);
  select.options[0].textContent = 'Auto · ' + label;
  try { select.value = localStorage.getItem('aditusan-season') || 'auto'; } catch {}
  if (!select.value) select.value = 'auto';
  function paint() {
    const season = select.value === 'auto' ? current : select.value;
    root.dataset.season = season;
    document.querySelector('#season-context').textContent = 'The shrine in ' + season + '.';
  }
  select.addEventListener('change', () => {
    try { localStorage.setItem('aditusan-season', select.value); } catch {}
    paint();
  });
  paint();

  const weather = document.querySelector('.weather');
  // Ambient particles follow seasonal-tree.js. Only the homepage has a canopy.
  const canvas = document.createElement('canvas');
  weather.append(canvas);
  const context = canvas.getContext('2d');
  const colors = {
    summer: ['#64816e'],
    spring: ['#e8a5ae', '#f2bac1', '#f8d8d6', '#cf7f93', '#f5c7cd'],
    autumn: ['#a75136', '#c8793c', '#cc984e', '#9b4936', '#d0a664'],
    winter: ['#f6faf8']
  };
  let width = 0, height = 0, elapsed = 0, lastTime = 0, frame = 0;
  let active = '', visible = true, particles = [];

  function spawn(scatter) {
    const kind = active === 'winter' ? 'snow' : active === 'spring' ? 'petal' : active === 'summer' ? 'breeze' : 'leaf';
    const palette = colors[active];
    const breeze = kind === 'breeze';
    let x = breeze ? 0 : Math.random() * width;
    const y = breeze ? 12 + Math.random() * height * .56 : scatter ? Math.random() * height : -12;
    const color = palette[Math.floor(Math.random() * palette.length)];
    const size = kind === 'snow' ? 1 + Math.random() * 1.8 : 3 + Math.random() * 2;
    // Keep the whole wind stroke, including its long tail, inside the garden.
    if (breeze) {
      const start = 13 * size + 4;
      const span = Math.max(0, width - start - 10 * size - 4);
      x = start + (scatter ? Math.random() * span : 0);
    }
    return {
      kind, x, y, size, color,
      vx: breeze ? 65 + Math.random() * 40 : -5 + Math.random() * 15,
      vy: breeze ? .5 : kind === 'snow' ? 19 + Math.random() * 18 : 20 + Math.random() * 15,
      angle: breeze ? 0 : Math.random() * Math.PI * 2, spin: breeze ? 0 : (Math.random() - .5) * 2,
      phase: Math.random() * Math.PI * 2, age: scatter ? .5 : 0,
      life: kind === 'snow' ? 32 : 18
    };
  }

  function drawParticle(particle, dt, wind) {
    const p = particle;
    p.age += dt;
    p.vy += dt * (p.kind === 'snow' || p.kind === 'breeze' ? 0 : 1.6);
    p.x += (p.vx + wind * (p.kind === 'snow' ? 15 : 30) + Math.sin(p.age * 1.6 + p.phase) * 9) * dt;
    p.y += p.vy * dt;
    p.angle += p.spin * dt;
    const fadeIn = Math.min(1, p.age / .3);
    const fadeOut = Math.min(1, Math.max(0, (p.life - p.age) / 1.5), Math.max(0, (height - p.y) / 50));
    let edgeFade = 1;
    if (p.kind === 'breeze') {
      const room = Math.min(p.x - 13 * p.size, width - p.x - 10 * p.size) - 4;
      if (room <= 0) return;
      const t = Math.min(1, room / 32);
      edgeFade = t * t * (3 - 2 * t);
    }
    context.save();
    context.globalAlpha = fadeIn * fadeOut * edgeFade * (p.kind === 'breeze' ? .22 : p.kind === 'snow' ? .72 : .8);
    context.translate(p.x, p.y);
    context.rotate(p.angle);
    context.fillStyle = p.color;
    context.beginPath();
    const r = p.size;
    if (p.kind === 'breeze') {
      context.strokeStyle = p.color;
      context.lineWidth = .8;
      context.moveTo(-r * 13, 0);
      context.bezierCurveTo(-r * 5, -r * 2, r * 2, r * 2, r * 10, 0);
      context.stroke();
    } else if (p.kind === 'petal') {
      context.moveTo(0, -r);
      context.bezierCurveTo(r * 1.6, -r, r * 1.4, r * 1.3, 0, r * 1.7);
      context.bezierCurveTo(-r * 1.3, r * .5, -r * 1.2, -r * .8, 0, -r);
    } else if (p.kind === 'leaf') {
      const points = [[0, -1.7], [.35, -.65], [.95, -.9], [.7, -.2], [1.3, .2], [.45, .45], [.12, 1.15], [-.2, .45], [-.95, .5], [-.65, -.1], [-1, -.7], [-.3, -.5]];
      points.forEach(([x, y], index) => { if (!index) context.moveTo(x * r, y * r); else context.lineTo(x * r, y * r); });
      context.closePath();
    } else {
      context.arc(0, 0, r, 0, Math.PI * 2);
    }
    if (p.kind !== 'breeze') context.fill();
    if (p.kind === 'snow') {
      context.strokeStyle = 'rgba(105, 139, 149, .35)';
      context.lineWidth = .45;
      context.stroke();
    }
    context.restore();
  }

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
    lastTime = now;
    elapsed += dt;
    const gust = Math.pow((1 + Math.sin(elapsed * .58 - 1)) / 2, 5);
    const wind = .18 + Math.sin(elapsed * .46) * .26 + Math.sin(elapsed * .91) * .09 + gust * .9;
    // Clear all backing pixels, including the last row and column at fractional zoom.
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    particles.forEach((p, i) => {
      drawParticle(p, dt, wind);
      if (p.kind === 'breeze') {
        if (p.x + 10 * p.size >= width - 4 || p.age >= p.life) particles[i] = spawn(false);
      } else if (p.y > height || p.age >= p.life) particles[i] = spawn(false);
      else if (p.x > width + 10) p.x = -10;
      else if (p.x < -10) p.x = width + 10;
    });
    frame = requestAnimationFrame(tick);
  }

  function syncWeather() {
    if (!context) return;
    cancelAnimationFrame(frame);
    lastTime = 0;
    const season = root.dataset.season;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!colors[season] || !visible || document.hidden || !w || !h ||
        root.classList.contains('reduce-motion')) return;
    if (active !== season || width !== w || height !== h) {
      active = season;
      width = w;
      height = h;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const small = width < 350;
      const count = season === 'summer' ? (small ? 3 : 5) : season === 'winter' ? (small ? 16 : 24) : (small ? 9 : 14);
      particles = Array.from({length: count}, () => spawn(true));
    }
    tick(performance.now());
  }

  if (context) {
    new MutationObserver(syncWeather).observe(root, {attributes: true, attributeFilter: ['data-season', 'class']});
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncWeather();
      }).observe(weather.parentElement);
    }
    addEventListener('resize', syncWeather, {passive: true});
    document.addEventListener('visibilitychange', syncWeather);
    syncWeather();
  }

  const pool = document.querySelector('.water');
  pool.hidden = false;
  pool.addEventListener('click', event => {
    const b = pool.getBoundingClientRect();
    const x = event.detail ? event.clientX - b.left : b.width / 2;
    const y = event.detail ? event.clientY - b.top : b.height / 2;
    const ring = document.createElement('span');
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    pool.append(ring);
    setTimeout(() => ring.remove(), root.classList.contains('reduce-motion') ? 350 : 1400);
  });

  const months = [...document.querySelectorAll('.month-links a')];
  const entries = months.map(a => document.getElementById(a.hash.slice(1)));
  function highlightMonth() {
    let index = 0;
    entries.forEach((entry, i) => {
      if (entry.getBoundingClientRect().top < Math.max(240, innerHeight * .38)) index = i;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 2) index = months.length - 1;
    months.forEach((a, i) => {
      if (i === index) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', highlightMonth, { passive: true });
  addEventListener('resize', highlightMonth);
  highlightMonth();
})();
