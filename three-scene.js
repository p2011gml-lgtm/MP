
(() => {
  const canvas = document.getElementById('hero3d');
  if (!canvas) return;

  const hero = canvas.closest('.hero');

  function fallback() {
    if (!hero || hero.querySelector('.bolt-fallback')) return;

    const bolt = document.createElement('div');
    bolt.className = 'bolt-fallback';
    bolt.setAttribute('aria-hidden', 'true');
    hero.appendChild(bolt);
  }

  if (!window.THREE) {
    fallback();
    return;
  }

  try {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.devicePixelRatio < 2
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.5)
    );
    renderer.setClearColor(0x000000, 0);

    const group = new THREE.Group();
    scene.add(group);

    const shape = new THREE.Shape();
    shape.moveTo(.35, 2.5);
    shape.lineTo(-.75, .55);
    shape.lineTo(-.08, .55);
    shape.lineTo(-.58, -2.35);
    shape.lineTo(1.05, .05);
    shape.lineTo(.35, .05);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: .42,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: .12,
      bevelThickness: .12
    });

    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      color: 0xffd21a,
      metalness: .72,
      roughness: .2,
      emissive: 0x8c5b00,
      emissiveIntensity: .6
    });

    const bolt = new THREE.Mesh(geometry, material);
    bolt.position.x = -.15;
    group.add(bolt);

    const edge = new THREE.EdgesGeometry(geometry, 22);
    const line = new THREE.LineSegments(
      edge,
      new THREE.LineBasicMaterial({
        color: 0xffef9a,
        transparent: true,
        opacity: .5
      })
    );

    line.position.copy(bolt.position);
    group.add(line);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));

    const point = new THREE.PointLight(0xffc400, 32, 14);
    point.position.set(1, 2, 4);
    scene.add(point);

    const rim = new THREE.PointLight(0xffa900, 16, 10);
    rim.position.set(-3, -2, 2);
    scene.add(rim);

    const particles = new THREE.Group();
    scene.add(particles);

    for (let i = 0; i < 55; i++) {
      const geometry = new THREE.SphereGeometry(
        .012 + Math.random() * .025, 6, 6
      );

      const material = new THREE.MeshBasicMaterial({
        color: i % 3 ? 0xffd21a : 0xffffff,
        transparent: true,
        opacity: .5
      });

      const particle = new THREE.Mesh(geometry, material);
      particle.position.set(
        (Math.random() - .5) * 7,
        (Math.random() - .5) * 6,
        (Math.random() - .5) * 2
      );

      particle.userData.phase = Math.random() * 6.28;
      particles.add(particle);
    }

    let mx = 0;
    let my = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / Math.max(rect.height, 1);
      camera.updateProjectionMatrix();
    }

    window.addEventListener('resize', resize);
    resize();

    canvas.addEventListener('pointermove', event => {
      const rect = canvas.getBoundingClientRect();
      mx = ((event.clientX - rect.left) / rect.width - .5) * .45;
      my = ((event.clientY - rect.top) / rect.height - .5) * .35;
    });

    const clock = new THREE.Clock();

    function render() {
      requestAnimationFrame(render);

      const time = clock.getElapsedTime();

      if (!reduced) {
        group.rotation.y += (mx - group.rotation.y) * .035;
        group.rotation.x += (
          my + Math.sin(time * .45) * .07 - group.rotation.x
        ) * .035;

        group.position.y = Math.sin(time * .7) * .08;

        particles.children.forEach(particle => {
          particle.position.y +=
            Math.sin(time + particle.userData.phase) * .0009;
        });

        material.emissiveIntensity =
          .42 + Math.sin(time * 2) * .18;
      }

      renderer.render(scene, camera);
    }

    render();

  } catch (error) {
    console.warn('Usando raio alternativo:', error);
    fallback();
  }
})();
