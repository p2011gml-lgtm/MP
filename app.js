
(() => {
  const intro = document.getElementById('intro');
  const canvas = document.getElementById('fx');
  const ctx = canvas.getContext('2d', { alpha: true });
  const skip = document.getElementById('skip');

  let w, h, dpr, raf;
  let finished = false;
  let start = performance.now();
  let particles = [];

  const rand = (min, max) => Math.random() * (max - min) + min;

  // Impede a rolagem durante a abertura.
  document.documentElement.style.overflow = 'hidden';

  // Resolução otimizada para melhorar a fluidez.
  function resize() {
    w = innerWidth;
    h = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.25);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createLightning();
  }

  let bolt = [];
  let branches = [];

  // O raio é criado uma única vez.
  function createLightning() {
    bolt = [];

    const startX = w * 0.51;
    const endX = w * 0.50;
    const endY = h * 0.69;
    const segments = 15;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;

      bolt.push({
        x: startX + (endX - startX) * t +
          (i === 0 || i === segments ? 0 : rand(-20, 20)),
        y: -30 + (endY + 30) * t
      });
    }

    branches = [];

    [4, 7, 10].forEach((index, i) => {
      const p = bolt[index];

      branches.push([
        p,
        { x: p.x + (i % 2 ? 95 : -90), y: p.y + 65 },
        { x: p.x + (i % 2 ? 125 : -125), y: p.y + 115 }
      ]);
    });
  }

  function drawLine(points, color, width, blur, alpha) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = alpha;
    ctx.beginPath();

    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.stroke();
    ctx.restore();
  }

  function drawLightning(alpha = 1) {
    drawLine(bolt, '#b87513', 12, 20, alpha * 0.3);
    drawLine(bolt, '#ffd45b', 6, 12, alpha * 0.8);
    drawLine(bolt, '#fff8dc', 2.5, 5, alpha);

    branches.forEach(branch => {
      drawLine(branch, '#ffe39a', 1.5, 7, alpha * 0.8);
    });
  }

  function createParticles(x, y) {
    for (let i = 0; i < 65; i++) {
      const angle = rand(-Math.PI, 0);
      const speed = rand(1, 4);

      particles.push({
        x: x + rand(-10, 10),
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: rand(35, 65),
        size: rand(1, 2.5)
      });
    }
  }

  function drawParticles() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy += 0.045;
      p.life--;

      ctx.globalAlpha = Math.max(0, p.life / 65);
      ctx.fillStyle = '#ffc744';
      ctx.shadowColor = '#ffb21e';
      ctx.shadowBlur = 7;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) particles.splice(i, 1);
    }

    ctx.restore();
  }

  function finishIntro() {
    if (finished) return;

    finished = true;
    cancelAnimationFrame(raf);

    intro.classList.add('done');
    document.documentElement.style.overflow = '';

    setTimeout(() => {
      intro.remove();
    }, 1000);
  }

  skip.addEventListener('click', finishIntro);

  function animate(now) {
    if (finished) return;

    const t = now - start;

    ctx.clearRect(0, 0, w, h);

    // 1. O raio desce.
    if (t < 1250) {
      ctx.save();

      const progress = Math.min(1, t / 950);
      ctx.beginPath();
      ctx.rect(0, 0, w, h * (0.02 + progress * 0.72));
      ctx.clip();

      drawLightning();
      ctx.restore();
    }

    // 2. Impacto e rachaduras.
    if (t >= 950 && !intro.classList.contains('hit')) {
      intro.classList.add('hit');
      createParticles(w * 0.5, h * 0.72);
    }

    // 3. O raio desaparece gradualmente.
    if (t >= 1050 && t < 1950) {
      const opacity = Math.max(0, 1 - (t - 1050) / 900);
      drawLightning(opacity * 0.7);
    }

    // 4. A logo começa a sair do chão.
    if (t >= 1900 && !intro.classList.contains('logo-show')) {
      intro.classList.add('logo-show');
      createParticles(w * 0.5, h * 0.68);
    }

    drawParticles();

    // 5. Revela a página sem trocar de tela.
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
