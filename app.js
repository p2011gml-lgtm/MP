
(() => {
  const intro = document.getElementById('intro');
  const canvas = document.getElementById('fx');
  const ctx = canvas.getContext('2d', { alpha: true });
  const skip = document.getElementById('skip');

  let w, h, dpr, raf;
  let finished = false;
  let start = performance.now();
  let particles = [];
  let bolt = [];
  let branches = [];

  const rand = (min, max) => Math.random() * (max - min) + min;

  document.documentElement.style.overflow = 'hidden';

  // Ponto exato em que o raio encontra a superfície.
  const impactY = () => h * 0.735;

  function resize() {
    w = innerWidth;
    h = innerHeight;

    // Limita a resolução interna para melhorar o desempenho.
    dpr = Math.min(devicePixelRatio || 1, 1.15);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createLightning();
  }

  function createLightning() {
    bolt = [];

    const endX = w * 0.5;
    const endY = impactY();
    const segments = 13;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;

      bolt.push({
        x: endX + (i === 0 || i === segments ? 0 : rand(-22, 22)),
        y: -30 + (endY + 30) * t
      });
    }

    branches = [];

    [4, 7, 10].forEach((index, i) => {
      const p = bolt[index];

      branches.push([
        p,
        {
          x: p.x + (i % 2 ? 85 : -85),
          y: p.y + 55
        },
        {
          x: p.x + (i % 2 ? 120 : -115),
          y: p.y + 100
        }
      ]);
    });
  }

  function drawLine(points, color, width, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();

    for (let i = 0; i < points.length; i++) {
      const p = points[i];

      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }

    ctx.stroke();
    ctx.restore();
  }

  function drawLightning(alpha = 1) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Brilho externo.
    ctx.shadowColor = '#ffb52e';
    ctx.shadowBlur = 18;
    drawLine(bolt, '#c77a17', 11, alpha * 0.45);

    // Corpo dourado.
    ctx.shadowBlur = 10;
    drawLine(bolt, '#ffd45b', 5, alpha * 0.9);

    // Núcleo branco.
    ctx.shadowBlur = 5;
    drawLine(bolt, '#fffbe9', 2, alpha);

    branches.forEach(branch => {
      ctx.shadowBlur = 5;
      drawLine(branch, '#ffe39a', 1.5, alpha * 0.75);
    });

    ctx.restore();
  }

  function createParticles(x, y) {
    for (let i = 0; i < 42; i++) {
      const angle = rand(-Math.PI, 0);
      const speed = rand(1.2, 3.5);

      particles.push({
        x: x + rand(-8, 8),
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: rand(30, 55),
        maxLife: 55,
        size: rand(1, 2.2)
      });
    }
  }

  function drawParticles() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.shadowBlur = 0;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy += 0.035;
      p.life--;

      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = '#ffc744';

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }

    ctx.restore();
  }

  function finishIntro() {
    if (finished) return;

    finished = true;
    cancelAnimationFrame(raf);

    intro.classList.add('done');
    document.documentElement.style.overflow = '';

    setTimeout(() => intro.remove(), 1000);
  }

  skip.addEventListener('click', finishIntro);

  function animate(now) {
    if (finished) return;

    const t = now - start;

    ctx.clearRect(0, 0, w, h);

    // O raio desce até tocar exatamente a superfície.
    if (t < 1150) {
      const progress = Math.min(1, t / 1050);
      const visibleHeight = impactY() * progress + 30;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, visibleHeight);
      ctx.clip();

      drawLightning();
      ctx.restore();
    }

    // Impacto sincronizado com a ponta do raio.
    if (t >= 1050 && !intro.classList.contains('hit')) {
      intro.classList.add('hit');

      createParticles(w * 0.5, impactY());
    }

    // O raio desaparece depois do impacto.
    if (t >= 1150 && t < 2050) {
      const opacity = Math.max(0, 1 - (t - 1150) / 900);
      drawLightning(opacity);
    }

    // A logo emerge da cratera.
    if (t >= 1950 && !intro.classList.contains('logo-show')) {
      intro.classList.add('logo-show');
      createParticles(w * 0.5, impactY());
    }

    drawParticles();

    if (t >= 5900) {
      finishIntro();
      return;
    }

    raf = requestAnimationFrame(animate);
  }

  addEventListener('resize', resize, { passive: true });

  resize();
  raf = requestAnimationFrame(animate);

  // Formulário de orçamento.
  document.getElementById('quoteForm').addEventListener('submit', e => {
    e.preventDefault();

    const kind = document.getElementById('kind').value;
    const service = document.getElementById('service').value.trim();
    const details = document.getElementById('details').value.trim();

    if (!kind || !service) return;

    const number = kind === 'simple'
      ? '5574999373023'
      : '5574812555678';

    const category = kind === 'simple'
      ? 'Serviço simples'
      : 'Projeto ou serviço de maior porte';

    const message =
      `Olá! Gostaria de solicitar um orçamento.\n\n` +
      `Categoria: ${category}\n` +
      `Serviço: ${service}\n` +
      `Detalhes: ${details || 'Não informado'}`;

    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  });
})();
