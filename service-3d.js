
(() => {
  'use strict';

  if (!window.THREE) {
    console.error('MP: Three.js não foi carregado.');
    return;
  }

  const THREE = window.THREE;
  const activeScenes = new Map();

  const COLORS = {
    black: 0x20252b,
    metal: 0x9ba7b2,
    gold: 0xe5ad32,
    blue: 0x2879c8,
    white: 0xe5e9ed,
    green: 0x35a875
  };

  function material(color, metalness = 0.3) {
    return new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness: 0.42
    });
  }

  function addBox(group, x, y, z, w, h, d, mat) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      mat
    );

    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function addCylinder(group, x, y, z, radius, height, mat) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 24),
      mat
    );

    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function buildPanel(group) {
    const dark = material(COLORS.black, 0.6);
    const metal = material(COLORS.metal, 0.75);
    const gold = material(COLORS.gold, 0.5);
    const blue = material(COLORS.blue);

    addBox(group, 0, 0, 0, 2.2, 2.7, 0.55, dark);
    addBox(group, 0, 1.32, 0.3, 1.9, 0.08, 0.08, metal);

    for (let i = 0; i < 3; i++) {
      const x = -0.65 + i * 0.65;

      addBox(group, x, 0.45, 0.32, 0.38, 0.75, 0.18, metal);
      addBox(group, x, 0.55, 0.43, 0.16, 0.13, 0.04, gold);
      addBox(group, x, 0.2, 0.43, 0.16, 0.1, 0.04, blue);
    }

    for (let i = 0; i < 4; i++) {
      addBox(
        group,
        -0.72 + i * 0.48,
        -0.55,
        0.34,
        0.3,
        0.35,
        0.16,
        metal
      );
    }

    addBox(group, 0, -1.05, 0.3, 1.8, 0.08, 0.08, gold);
  }

  function buildSolar(group) {
    const metal = material(COLORS.metal, 0.8);
    const blue = material(0x174c83, 0.65);
    const gold = material(COLORS.gold);

    addBox(group, 0, 0.4, 0, 2.5, 0.12, 1.8, metal);

    for (let i = 0; i < 3; i++) {
      addBox(
        group,
        -0.82 + i * 0.82,
        0.5,
        0,
        0.76,
        0.04,
        1.55,
        blue
      );
    }

    addCylinder(group, 0, -0.55, 0, 0.07, 1.8, metal);
    addBox(group, 0, -1.45, 0, 1.5, 0.12, 0.8, gold);
  }

  function buildHome(group) {
    const wall = material(COLORS.white);
    const roof = material(COLORS.gold);
    const dark = material(COLORS.black);

    addBox(group, 0, 0, 0, 2.3, 1.8, 1.6, wall);
    addBox(group, 0, 1.05, 0, 2.8, 0.16, 1.9, roof);
    addBox(group, -0.55, -0.35, 0.83, 0.55, 0.9, 0.08, dark);
    addBox(group, 0.55, -0.35, 0.83, 0.55, 0.55, 0.08, dark);
  }

  function buildFactory(group) {
    const dark = material(COLORS.black, 0.6);
    const metal = material(COLORS.metal, 0.8);
    const gold = material(COLORS.gold);

    addBox(group, 0, 0, 0, 2.6, 1.8, 1.7, dark);
    addBox(group, 0, 1, 0, 2.8, 0.15, 1.9, metal);

    for (let i = 0; i < 3; i++) {
      addBox(
        group,
        -0.75 + i * 0.75,
        -0.2,
        0.9,
        0.4,
        0.65,
        0.08,
        gold
      );
    }
  }

  function buildAutomation(group) {
    const dark = material(COLORS.black);
    const blue = material(COLORS.blue);
    const gold = material(COLORS.gold);

    addBox(group, 0, 0, 0, 2.3, 2.4, 0.5, dark);
    addBox(group, 0, 0.75, 0.35, 1.7, 0.35, 0.15, blue);

    for (let i = 0; i < 3; i++) {
      addCylinder(
        group,
        -0.65 + i * 0.65,
        -0.25,
        0.4,
        0.2,
        0.16,
        gold
      );
    }
  }

  function buildLamp(group) {
    const metal = material(COLORS.metal, 0.8);
    const gold = material(COLORS.gold);

    addCylinder(group, 0, 0, 0, 0.06, 2.5, metal);
    addBox(group, 0.35, 1.2, 0, 0.9, 0.12, 0.3, metal);
    addBox(group, 0.35, 1.08, 0, 0.65, 0.08, 0.24, gold);
  }

  function buildMaintenance(group) {
    const metal = material(COLORS.metal, 0.8);
    const gold = material(COLORS.gold);

    addCylinder(group, 0, 0, 0, 0.7, 0.18, metal);
    addCylinder(group, 0, 0, 0.12, 0.3, 0.22, gold);
    addBox(group, 0, -0.85, 0, 1.8, 0.12, 0.5, metal);
  }

  function buildProject(group) {
    const white = material(COLORS.white);
    const blue = material(COLORS.blue);

    addBox(group, 0, 0, 0, 2.2, 2.6, 0.12, white);

    for (let i = 0; i < 5; i++) {
      addBox(
        group,
        0,
        0.85 - i * 0.4,
        0.1,
        1.55,
        0.025,
        0.025,
        blue
      );
    }
  }

  function buildGeneric(group) {
    buildPanel(group);
  }

  const BUILDERS = {
    panel: buildPanel,
    solar: buildSolar,
    home: buildHome,
    factory: buildFactory,
    automation: buildAutomation,
    lamp: buildLamp,
    maintenance: buildMaintenance,
    project: buildProject,
    other: buildGeneric
  };

  function initialize(canvas) {
    if (activeScenes.has(canvas)) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(4, 3, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene.add(new THREE.AmbientLight(0xffffff, 1.8));

    const light = new THREE.DirectionalLight(0xffffff, 2.5);
    light.position.set(4, 6, 5);
    scene.add(light);

    const group = new THREE.Group();
    scene.add(group);

    const type = canvas.dataset.model || 'panel';
    const builder = BUILDERS[type] || buildPanel;
    builder(group);

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let zoom = 6;
    let frame = 0;

    function resize() {
      const width = canvas.clientWidth || 300;
      const height = canvas.clientHeight || 220;

      renderer.setSize(width, height, false);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function pointerDown(event) {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;

      canvas.setPointerCapture(event.pointerId);
    }

    function pointerMove(event) {
      if (!dragging) return;

      group.rotation.y +=
        (event.clientX - previousX) * 0.009;

      group.rotation.x +=
        (event.clientY - previousY) * 0.006;

      previousX = event.clientX;
      previousY = event.clientY;
    }

    function pointerUp() {
      dragging = false;
    }

    function wheel(event) {
      event.preventDefault();

      zoom = Math.max(
        3.5,
        Math.min(10, zoom + event.deltaY * 0.008)
      );

      camera.position.setLength(zoom);
    }

    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointermove', pointerMove);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerUp);
    canvas.addEventListener('wheel', wheel, { passive: false });

    function animate() {
      if (!dragging) {
        group.rotation.y += 0.002;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }

    resize();
    frame = requestAnimationFrame(animate);

    activeScenes.set(canvas, {
      renderer,
      resize,
      frame
    });
  }

  function reset(canvas) {
    const item = activeScenes.get(canvas);
    if (!item) return;

    const group = canvas.__mpGroup;
    if (group) {
      group.rotation.set(0, 0, 0);
    }
  }

  function expand(canvas) {
    const viewer = canvas.closest('.service-viewer');
    if (!viewer) return;

    viewer.classList.toggle('expanded');

    setTimeout(() => {
      const item = activeScenes.get(canvas);
      if (item) item.resize();
    }, 100);
  }

  function start() {
    const canvases = document.querySelectorAll(
      'canvas.service-3d'
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          initialize(entry.target);
        }
      });
    }, { threshold: 0.1 });

    canvases.forEach(canvas => observer.observe(canvas));

    document.addEventListener('click', event => {
      const expandButton = event.target.closest(
        '[data-3d-expand]'
      );

      const resetButton = event.target.closest(
        '[data-3d-reset]'
      );

      if (expandButton) {
        const canvas = expandButton
          .closest('.service-viewer')
          ?.querySelector('canvas.service-3d');

        if (canvas) expand(canvas);
      }

      if (resetButton) {
        const canvas = resetButton
          .closest('.service-viewer')
          ?.querySelector('canvas.service-3d');

        if (canvas) reset(canvas);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.MPService3D = {
    initialize,
    reset,
    expand
  };
})();

