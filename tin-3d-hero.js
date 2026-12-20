/**
 * True Bark — Interactive 3D Studio Cylinder Tin Hero (WebGL / Three.js)
 * Renders the physical 73mm × 120mm composite cylinder can wrapped in the
 * actual formalized 235mm active print artwork, with PBR specular gold-foil
 * mapping, spun-metal chime rims, procedural studio softbox reflections,
 * drag-to-spin spring inertia, and live Gold / Kraft edition switching.
 */

import * as THREE from './assets/vendor/three.module.min.js';

const EDITIONS = {
  gold: {
    id: 'gold',
    productId: 'true-bark-powder-gold-tin',
    variantIndex: 0,
    priceUSD: 19.0,
    title: 'Edition A · Dark Gold',
    spec: '73×120mm Can · 100g Brushed Gold',
    wrapUrl: 'assets/images/tin-wrap-gold-3d.webp',
    metalMapUrl: 'assets/images/tin-wrap-gold-metalness.webp',
    roughMapUrl: 'assets/images/tin-wrap-gold-roughness.webp',
    fallbackImg: 'assets/images/tin-hero-gold-instant.webp',
    rimColor: 0xdab45e,
    rimMetalness: 0.92,
    rimRoughness: 0.24,
    lidColor: 0x1a120c,
    lidMetalness: 0.35,
    lidRoughness: 0.42,
    labelMetalness: 0.92,
    labelRoughness: 0.96,
    labelBumpScale: 0.008
  },
  kraft: {
    id: 'kraft',
    productId: 'true-bark-powder-brown-tin',
    variantIndex: 0,
    priceUSD: 17.0,
    title: 'Edition B · Artisan Kraft',
    spec: '73×120mm Can · 100g Matte Black',
    wrapUrl: 'assets/images/tin-wrap-kraft-3d.webp',
    metalMapUrl: null,
    roughMapUrl: null,
    fallbackImg: 'assets/images/Cylinder_Tin_Kraft_Square.jpg',
    rimColor: 0x1b1715,
    rimMetalness: 0.32,
    rimRoughness: 0.44,
    lidColor: 0x181412,
    lidMetalness: 0.25,
    lidRoughness: 0.52,
    labelMetalness: 0.05,
    labelRoughness: 0.86,
    labelBumpScale: 0.004
  }
};

// Camera angle presets (u = 0.50 center of front panel faces +Z at rotY = Math.PI)
const VIEW_PRESETS = {
  front: { y: Math.PI - 0.16, x: 0.10 },
  seal: { y: Math.PI + 2.08, x: 0.08 },
  nutrition: { y: Math.PI - 2.08, x: 0.08 }
};

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0705);

  const addLightPanel = (w, h, color, intensity, pos, lookAt = [0, 0, 0]) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
  };

  // Warm overhead softbox (brings crisp specular sheen across brushed gold top rim)
  addLightPanel(10, 6, 0xfff1d6, 2.4, [0, 8, 2]);
  // Tall right-front key strip light (creates dramatic vertical metallic glint down the cylinder)
  addLightPanel(3.2, 11, 0xffe4b3, 3.0, [7.5, 1.5, 6.5]);
  // Subtle warm-amber left rim kicker (separates silhouette from obsidian background)
  addLightPanel(2.4, 10, 0xd8a85a, 2.0, [-7.5, 0.8, 3.5]);
  // Soft rear rim highlight
  addLightPanel(4.5, 8, 0xf2d18e, 1.5, [0, 2.5, -8]);
  // Low warm bounce card
  addLightPanel(12, 12, 0x4b311d, 0.7, [0, -6.5, 0]);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.34)');
  grad.addColorStop(0.8, 'rgba(0, 0, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function initTinHero3D() {
  const stage = document.getElementById('hero-3d-stage');
  const canvasMount = document.getElementById('hero-3d-canvas-wrap');
  const fallbackImg = document.getElementById('hero-3d-fallback');
  const editionSpecEl = document.getElementById('hero-3d-edition-spec');
  const editionBtns = [...document.querySelectorAll('[data-tin-edition]')];
  const viewBtns = [...document.querySelectorAll('[data-tin-view]')];

  if (!stage || !canvasMount) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let activeEditionKey = 'gold';
  let renderer;

  // Sync hero CTA & edition buttons (works even in fallback non-WebGL mode)
  function syncEditionUI(key) {
    activeEditionKey = key;
    const cfg = EDITIONS[key] || EDITIONS.gold;
    editionBtns.forEach((btn) => {
      const isMatch = btn.dataset.tinEdition === key;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    if (editionSpecEl) {
      editionSpecEl.textContent = cfg.spec;
    }
    if (fallbackImg && !stage.classList.contains('is-3d-ready')) {
      fallbackImg.src = cfg.fallbackImg;
    }
    if (typeof window.syncHeroReserveEdition === 'function') {
      window.syncHeroReserveEdition(cfg.productId, cfg.variantIndex, cfg.priceUSD, cfg.title);
    }
  }

  // Test WebGL availability safely
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    // Graceful static fallback already displayed
    editionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        syncEditionUI(btn.dataset.tinEdition);
        if (fallbackImg) fallbackImg.src = EDITIONS[btn.dataset.tinEdition].fallbackImg;
      });
    });
    syncEditionUI('gold');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvasMount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envMap = createStudioEnvironment(renderer);
  scene.environment = envMap;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.36, 7.15);
  camera.lookAt(0, -0.02, 0);

  // Studio Three-Point Light Rig
  const ambient = new THREE.AmbientLight(0xffe9c8, 0.35);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.0);
  keyLight.position.set(4.5, 5.2, 5.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd9a853, 1.45);
  rimLight.position.set(-5.2, 2.2, -3.4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffd79a, 0.85, 16);
  fillLight.position.set(-3.2, -1.2, 4.4);
  scene.add(fillLight);

  // Build exact 73mm diameter × 120mm height composite cylinder tin
  const RADIUS = 0.90;
  const HEIGHT = 2.94; // ratio: (2 * 0.90) / 2.94 = 0.612 vs physical 73/120 = 0.608
  const SEGS = 96;

  const tinGroup = new THREE.Group();
  scene.add(tinGroup);

  // 1. Main cylindrical label wrap
  const labelGeo = new THREE.CylinderGeometry(RADIUS, RADIUS, HEIGHT - 0.12, SEGS, 1, true);
  const labelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.95,
    metalness: 0.92,
    envMapIntensity: 1.35
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  tinGroup.add(labelMesh);

  // 2. Spun-metal top & bottom rolled chime rims
  const rimMat = new THREE.MeshStandardMaterial({
    color: EDITIONS.gold.rimColor,
    metalness: EDITIONS.gold.rimMetalness,
    roughness: EDITIONS.gold.rimRoughness,
    envMapIntensity: 1.5
  });

  const lidMat = new THREE.MeshStandardMaterial({
    color: EDITIONS.gold.lidColor,
    metalness: EDITIONS.gold.lidMetalness,
    roughness: EDITIONS.gold.lidRoughness,
    envMapIntensity: 1.2
  });

  // Top rolled bead rim
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(RADIUS + 0.008, 0.044, 24, SEGS), rimMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = HEIGHT / 2 - 0.044;
  tinGroup.add(topRim);

  // Top recessed collar ring
  const topCollar = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS - 0.02, RADIUS - 0.02, 0.09, SEGS), rimMat);
  topCollar.position.y = HEIGHT / 2 - 0.07;
  tinGroup.add(topCollar);

  // Top brushed plug lid surface (slightly recessed inside gold rim)
  const topLid = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS - 0.065, RADIUS - 0.065, 0.04, SEGS), lidMat);
  topLid.position.y = HEIGHT / 2 - 0.032;
  tinGroup.add(topLid);

  // Subtle decorative inner score ring on top lid
  const topGroove = new THREE.Mesh(new THREE.TorusGeometry(RADIUS - 0.14, 0.008, 12, SEGS), rimMat);
  topGroove.rotation.x = Math.PI / 2;
  topGroove.position.y = HEIGHT / 2 - 0.01;
  tinGroup.add(topGroove);

  // Bottom rolled bead chime
  const botRim = new THREE.Mesh(new THREE.TorusGeometry(RADIUS + 0.006, 0.04, 24, SEGS), rimMat);
  botRim.rotation.x = Math.PI / 2;
  botRim.position.y = -HEIGHT / 2 + 0.04;
  tinGroup.add(botRim);

  // Bottom metal base plate
  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS - 0.015, RADIUS - 0.015, 0.05, SEGS), rimMat);
  botCap.position.y = -HEIGHT / 2 + 0.03;
  tinGroup.add(botCap);

  // Grounded contact shadow beneath the tin (stays flat beneath the floating/tilted tin)
  const shadowGeo = new THREE.PlaneGeometry(3.2, 3.2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: createContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.85
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -HEIGHT / 2 - 0.24;
  scene.add(shadowPlane);

  // Texture loader & cache
  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
  const texCache = {};

  function loadTex(url, isColor) {
    if (!url) return Promise.resolve(null);
    if (texCache[url]) return Promise.resolve(texCache[url]);
    return new Promise((resolve) => {
      loader.load(
        url,
        (tex) => {
          tex.anisotropy = maxAniso;
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.needsUpdate = true;
          texCache[url] = tex;
          resolve(tex);
        },
        undefined,
        () => resolve(null)
      );
    });
  }

  async function applyEdition(key, spin = false) {
    const cfg = EDITIONS[key] || EDITIONS.gold;
    syncEditionUI(key);

    const [wrapTex, metalTex, roughTex] = await Promise.all([
      loadTex(cfg.wrapUrl, true),
      loadTex(cfg.metalMapUrl, false),
      loadTex(cfg.roughMapUrl, false)
    ]);

    if (wrapTex) {
      labelMat.map = wrapTex;
      labelMat.metalnessMap = metalTex;
      labelMat.roughnessMap = roughTex;
      labelMat.bumpMap = metalTex;
      labelMat.bumpScale = metalTex ? cfg.labelBumpScale : 0;
      labelMat.metalness = cfg.labelMetalness;
      labelMat.roughness = cfg.labelRoughness;
      labelMat.needsUpdate = true;
    }

    rimMat.color.setHex(cfg.rimColor);
    rimMat.metalness = cfg.rimMetalness;
    rimMat.roughness = cfg.rimRoughness;
    rimMat.needsUpdate = true;

    lidMat.color.setHex(cfg.lidColor);
    lidMat.metalness = cfg.lidMetalness;
    lidMat.roughness = cfg.lidRoughness;
    lidMat.needsUpdate = true;

    if (spin && !reducedMotion) {
      targetRotY += Math.PI * 2;
    }
  }

  // Rotation & interaction physics state
  let currentRotY = VIEW_PRESETS.front.y;
  let targetRotY = VIEW_PRESETS.front.y;
  let currentRotX = VIEW_PRESETS.front.x;
  let targetRotX = VIEW_PRESETS.front.x;

  let isDragging = false;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let hoverOffsetX = 0;
  let hoverOffsetY = 0;
  let autoSpinEnabled = !reducedMotion;
  let idleResumeTimer = null;
  let isVisible = true;

  function pauseAutoSpinTemporarily() {
    autoSpinEnabled = false;
    if (idleResumeTimer) clearTimeout(idleResumeTimer);
    if (!reducedMotion) {
      idleResumeTimer = setTimeout(() => {
        autoSpinEnabled = true;
      }, 6500);
    }
  }

  // Pointer drag-to-rotate (mouse + touch)
  const domEl = renderer.domElement;
  domEl.style.touchAction = 'pan-y';

  domEl.addEventListener('pointerdown', (e) => {
    isDragging = true;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pauseAutoSpinTemporarily();
    stage.classList.add('is-dragging');
    domEl.setPointerCapture(e.pointerId);
  });

  domEl.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      targetRotY += dx * 0.0088;
      targetRotX = Math.max(-0.24, Math.min(0.38, targetRotX + dy * 0.0042));
      clearActiveViewButtons();
    } else if (finePointer && !reducedMotion) {
      const rect = domEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      hoverOffsetX = nx * 0.14;
      hoverOffsetY = ny * 0.06;
    }
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
  }

  domEl.addEventListener('pointerup', endDrag);
  domEl.addEventListener('pointercancel', endDrag);
  domEl.addEventListener('pointerleave', () => {
    hoverOffsetX = 0;
    hoverOffsetY = 0;
  });

  function clearActiveViewButtons() {
    viewBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
  }

  // Edition buttons
  editionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tinEdition;
      if (next === activeEditionKey) return;
      applyEdition(next, true);
    });
  });

  // View preset buttons (Front / Heritage Seal / Nutrition)
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = VIEW_PRESETS[btn.dataset.tinView];
      if (!preset) return;
      pauseAutoSpinTemporarily();
      // Find shortest angular turn so spinning feels silky and never jumps wildly
      const twoPi = Math.PI * 2;
      const baseTurns = Math.round((targetRotY - preset.y) / twoPi) * twoPi;
      targetRotY = baseTurns + preset.y;
      targetRotX = preset.x;
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Resize observer keeps aspect crisp across desktop & mobile
  function handleResize() {
    const rect = canvasMount.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(320, Math.round(rect.height));
    camera.aspect = w / h;
    // Slight responsive camera pull-back on narrow viewports so full tin + lid rim stay framed
    camera.position.z = w < 420 ? 7.9 : 7.05;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const ro = new ResizeObserver(handleResize);
  ro.observe(canvasMount);
  handleResize();

  // Pause rendering when scrolled offscreen to save GPU & battery
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(stage);
  }

  // Start clock fresh right when 3D becomes visible so float starts cleanly from y=0 with zero jump
  let startTime = 0;
  let lastFrame = 0;
  function animate(now) {
    requestAnimationFrame(animate);
    if (!isVisible) {
      lastFrame = now;
      return;
    }

    if (!startTime) {
      startTime = now;
      lastFrame = now;
    }
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    const elapsed = (now - startTime) / 1000;

    if (autoSpinEnabled && !isDragging) {
      targetRotY += dt * 0.20;
    }

    const ease = reducedMotion ? 0.28 : 0.085;
    currentRotY += (targetRotY + hoverOffsetX - currentRotY) * ease;
    currentRotX += (targetRotX + hoverOffsetY - currentRotX) * ease;

    tinGroup.rotation.y = currentRotY;
    tinGroup.rotation.x = currentRotX;
    tinGroup.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.045;

    renderer.render(scene, camera);
  }

  // Preload Edition A immediately, paint exact Frame 0 before handing off from instant poster
  applyEdition('gold', false).then(() => {
    tinGroup.rotation.y = VIEW_PRESETS.front.y;
    tinGroup.rotation.x = VIEW_PRESETS.front.x;
    tinGroup.position.y = 0;
    renderer.render(scene, camera);
    stage.classList.add('is-3d-ready');
    window.dispatchEvent(new CustomEvent('truebark:3d-ready'));
    requestAnimationFrame(animate);
    // Warm-cache Edition B after first frame settles
    setTimeout(() => loadTex(EDITIONS.kraft.wrapUrl, true), 400);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTinHero3D);
} else {
  initTinHero3D();
}
