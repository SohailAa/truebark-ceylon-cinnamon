/**
 * True Bark — Interactive 3D Multi-Product Hero Showcase (WebGL / Three.js)
 * Showcases all 8 True Bark SKUs in genuine interactive 3D:
 *   1. 100g Gold Cylinder Tin (73×120mm PBR Gold Foil)
 *   2. 100g Artisan Kraft Cylinder Tin (73×120mm Matte Black Rims)
 *   3. Twin Reserve Duo (Dual Side-by-Side 100g Cans)
 *   4. 50g Keepsake Cylinder Tin (Compact Discovery Can)
 *   5. 100g Eco-Refill Window Pouch (Sculpted 3D Gusseted Stand-Up Pouch + Front/Back Labels)
 *   6. 50g Window Pouch — Dark Gold Edition (Sculpted 3D Foil Stand-Up Pouch)
 *   7. 50g Alba Whole Quills Pouch (Sculpted 3D Kraft Stand-Up Pouch)
 *   8. 1g Barista Foil Sticks (3D Sculpted Metallic Foil Stick Trio + Front/Back Panels)
 */

import * as THREE from './assets/vendor/three.module.min.js';

const HERO_PRODUCTS = [
  {
    key: 'gold-tin',
    modelType: 'tin',
    productId: 'true-bark-powder-gold-tin',
    variantIndex: 0,
    priceUSD: 19.0,
    shortName: 'Gold Tin',
    ctaLabel: 'Reserve 100g Gold Tin',
    spec: '73×120mm Can · 100g Brushed Gold',
    radius: 0.90,
    height: 2.94,
    wrapUrl: 'assets/images/tin-wrap-gold-3d.webp',
    metalMapUrl: 'assets/images/tin-wrap-gold-metalness.webp',
    roughMapUrl: 'assets/images/tin-wrap-gold-roughness.webp',
    rimColor: 0xdab45e,
    rimMetalness: 0.92,
    rimRoughness: 0.24,
    lidColor: 0x1a120c,
    lidMetalness: 0.35,
    lidRoughness: 0.42,
    labelMetalness: 0.92,
    labelRoughness: 0.96,
    labelBumpScale: 0.008,
    views: [
      { id: 'front', label: 'Front', y: Math.PI - 0.16, x: 0.10 },
      { id: 'seal', label: 'Heritage Seal', y: Math.PI + 2.08, x: 0.08 },
      { id: 'nutrition', label: 'Nutrition', y: Math.PI - 2.08, x: 0.08 }
    ]
  },
  {
    key: 'kraft-tin',
    modelType: 'tin',
    productId: 'true-bark-powder-brown-tin',
    variantIndex: 0,
    priceUSD: 17.0,
    shortName: 'Kraft Tin',
    ctaLabel: 'Reserve 100g Kraft Tin',
    spec: '73×120mm Can · 100g Matte Black',
    radius: 0.90,
    height: 2.94,
    wrapUrl: 'assets/images/tin-wrap-kraft-3d.webp',
    metalMapUrl: null,
    roughMapUrl: null,
    rimColor: 0x1b1715,
    rimMetalness: 0.32,
    rimRoughness: 0.44,
    lidColor: 0x181412,
    lidMetalness: 0.25,
    lidRoughness: 0.52,
    labelMetalness: 0.05,
    labelRoughness: 0.86,
    labelBumpScale: 0.004,
    views: [
      { id: 'front', label: 'Front', y: Math.PI - 0.16, x: 0.10 },
      { id: 'seal', label: 'Heritage Seal', y: Math.PI + 2.08, x: 0.08 },
      { id: 'nutrition', label: 'Nutrition', y: Math.PI - 2.08, x: 0.08 }
    ]
  },
  {
    key: 'twin-duo',
    modelType: 'duo',
    productId: 'true-bark-tins-duo',
    variantIndex: 0,
    priceUSD: 32.0,
    shortName: 'Twin Duo',
    ctaLabel: 'Reserve Twin Duo',
    spec: '2× 100g Cans · Gold & Kraft Set',
    views: [
      { id: 'front', label: 'Front', y: -0.14, x: 0.11 },
      { id: 'seal', label: 'Side Angle', y: 0.95, x: 0.10 },
      { id: 'nutrition', label: 'Rear Specs', y: Math.PI - 0.15, x: 0.08 }
    ]
  },
  {
    key: 'tin-50g',
    modelType: 'tin',
    productId: 'true-bark-powder-50g-tin',
    variantIndex: 0,
    priceUSD: 12.5,
    shortName: '50g Tin',
    ctaLabel: 'Reserve 50g Tin',
    spec: '50g Discovery Can · 19 Servings',
    radius: 0.82,
    height: 2.34,
    wrapUrl: 'assets/images/tin-wrap-50g-gold-3d.webp',
    metalMapUrl: 'assets/images/tin-wrap-50g-gold-metalness.webp',
    roughMapUrl: 'assets/images/tin-wrap-50g-gold-roughness.webp',
    rimColor: 0xdab45e,
    rimMetalness: 0.92,
    rimRoughness: 0.24,
    lidColor: 0x1a120c,
    lidMetalness: 0.35,
    lidRoughness: 0.42,
    labelMetalness: 0.92,
    labelRoughness: 0.96,
    labelBumpScale: 0.008,
    views: [
      { id: 'front', label: 'Front', y: Math.PI - 0.16, x: 0.10 },
      { id: 'seal', label: 'Heritage Seal', y: Math.PI + 2.08, x: 0.08 },
      { id: 'nutrition', label: 'Nutrition', y: Math.PI - 2.08, x: 0.08 }
    ]
  },
  {
    key: 'pouch-100g',
    modelType: 'pouch',
    productId: 'true-bark-cinnamon-pouch-100g',
    variantIndex: 0,
    priceUSD: 15.0,
    shortName: '100g Pouch',
    ctaLabel: 'Reserve 100g Pouch',
    spec: '15×24×3cm Stand-Up · 100g Kraft Refill',
    width: 1.98,
    height: 3.04,
    depth: 0.72,
    bodyColor: 0xc8a373,
    bodyRoughness: 0.86,
    bodyMetalness: 0.04,
    frontUrl: 'assets/images/pouch-100g-kraft-front.webp',
    backUrl: 'assets/images/pouch-100g-kraft-back.webp',
    metalMapUrl: null,
    roughMapUrl: null,
    views: [
      { id: 'front', label: 'Front', y: -0.22, x: 0.08 },
      { id: 'seal', label: 'Back Label', y: Math.PI - 0.18, x: 0.06 },
      { id: 'nutrition', label: 'Gusset Profile', y: 1.15, x: 0.08 }
    ]
  },
  {
    key: 'pouch-50g',
    modelType: 'pouch',
    productId: 'true-bark-cinnamon-pouch-50g',
    variantIndex: 1,
    priceUSD: 11.0,
    shortName: '50g Pouch',
    ctaLabel: 'Reserve 50g Pouch',
    spec: '12×20×2cm Stand-Up · 50g Dark Gold',
    width: 1.78,
    height: 2.74,
    depth: 0.62,
    bodyColor: 0x160f0b,
    bodyRoughness: 0.64,
    bodyMetalness: 0.16,
    frontUrl: 'assets/images/pouch-50g-gold-front.webp',
    backUrl: 'assets/images/pouch-50g-gold-back.webp',
    metalMapUrl: 'assets/images/pouch-50g-gold-metalness.webp',
    roughMapUrl: 'assets/images/pouch-50g-gold-roughness.webp',
    views: [
      { id: 'front', label: 'Front', y: -0.22, x: 0.08 },
      { id: 'seal', label: 'Back Label', y: Math.PI - 0.18, x: 0.06 },
      { id: 'nutrition', label: 'Gusset Profile', y: 1.15, x: 0.08 }
    ]
  },
  {
    key: 'alba-quills',
    modelType: 'pouch',
    productId: 'true-bark-alba-quills-pouch-50g',
    variantIndex: 1,
    priceUSD: 14.0,
    shortName: 'Alba Quills',
    ctaLabel: 'Reserve Alba Quills',
    spec: '50g Whole 0.3mm Quills · Stand-Up Pouch',
    width: 1.82,
    height: 2.78,
    depth: 0.64,
    bodyColor: 0xc29967,
    bodyRoughness: 0.88,
    bodyMetalness: 0.04,
    frontUrl: 'assets/images/pouch-quills-kraft-front.webp',
    backUrl: 'assets/images/pouch-quills-kraft-back.webp',
    metalMapUrl: null,
    roughMapUrl: null,
    views: [
      { id: 'front', label: 'Front', y: -0.22, x: 0.08 },
      { id: 'seal', label: 'Back Label', y: Math.PI - 0.18, x: 0.06 },
      { id: 'nutrition', label: 'Gusset Profile', y: 1.15, x: 0.08 }
    ]
  },
  {
    key: 'barista-sticks',
    modelType: 'sticks',
    productId: 'true-bark-sugar-mix',
    variantIndex: 0,
    priceUSD: 22.0,
    shortName: '1g Sticks',
    ctaLabel: 'Reserve 25 Barista Sticks',
    spec: '52×115mm Alu-Foil · Box of 25 (1g Dose)',
    frontUrl: 'assets/images/sachet-1g-front.webp',
    backUrl: 'assets/images/sachet-1g-back.webp',
    metalMapUrl: 'assets/images/sachet-1g-metalness.webp',
    roughMapUrl: 'assets/images/sachet-1g-roughness.webp',
    views: [
      { id: 'front', label: 'Front Foil', y: -0.18, x: 0.12 },
      { id: 'seal', label: 'Rear Specs', y: Math.PI - 0.16, x: 0.10 },
      { id: 'nutrition', label: 'Trio Angle', y: 0.72, x: 0.14 }
    ]
  }
];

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

  addLightPanel(10, 6, 0xfff1d6, 2.4, [0, 8, 2]);
  addLightPanel(3.2, 11, 0xffe4b3, 3.0, [7.5, 1.5, 6.5]);
  addLightPanel(2.4, 10, 0xd8a85a, 2.0, [-7.5, 0.8, 3.5]);
  addLightPanel(4.5, 8, 0xf2d18e, 1.5, [0, 2.5, -8]);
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

// Procedural pillow displacement for a realistic stand-up barrier pouch
function createSculptedPouchGeometry(width, height, depth) {
  const geo = new THREE.BoxGeometry(width, height, depth, 28, 36, 6);
  const pos = geo.attributes.position;
  const halfW = width / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / halfW; // -1..1
    const ny = (y + halfH) / height; // 0 (bottom) .. 1 (top)

    // Taper width subtly wider near base, crisp straight sealed edges at top
    const widthProfile = 0.94 + 0.06 * Math.sin(Math.min(1, ny * 1.15) * Math.PI);
    x *= widthProfile;

    // Thickness profile: flat heat-sealed header at top (ny > 0.87), gusseted full belly below
    let thickFactor;
    if (ny > 0.88) {
      thickFactor = 0.07;
    } else if (ny > 0.82) {
      // Smooth transition across zipper track
      const t = (0.88 - ny) / 0.06;
      thickFactor = 0.07 + t * 0.24;
    } else {
      // Full filled pouch body tapering cleanly into bottom gusset
      const bodyT = ny / 0.82;
      thickFactor = 0.31 + 0.74 * Math.pow(1 - bodyT, 0.62);
    }

    // Pinch side edges smoothly into crisp heat-sealed side seams (|nx| > 0.86)
    const edgePinch = Math.pow(Math.max(0, Math.cos(nx * (Math.PI / 2))), 0.42);
    const sideSeal = Math.abs(nx) > 0.90 ? 0.06 : 0.06 + 0.94 * edgePinch;

    // Gentle gusset bottom flat foot so it stands squarely
    const baseFlat = ny < 0.05 ? 0.88 : 1.0;

    z = (z / halfD) * halfD * thickFactor * sideSeal * baseFlat;

    // Subtle horizontal zipper bead ridge at ny ~ 0.86
    if (Math.abs(ny - 0.865) < 0.015 && Math.abs(nx) < 0.92) {
      z += Math.sign(z || 1) * 0.016;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Curved sticker mesh that conforms seamlessly to the sculpted pouch front/back contour
function createConformingLabelGeometry(labelW, labelH, pouchW, pouchH, pouchD, yOffset, sideSign) {
  const geo = new THREE.PlaneGeometry(labelW, labelH, 24, 30);
  const pos = geo.attributes.position;
  const halfW = pouchW / 2;
  const halfH = pouchH / 2;
  const halfD = pouchD / 2;

  for (let i = 0; i < pos.count; i++) {
    let lx = pos.getX(i);
    let ly = pos.getY(i);

    // Flip X for back face so texture reads left-to-right when viewed from -Z
    const worldX = sideSign > 0 ? lx : -lx;
    const worldY = ly + yOffset;
    const nx = Math.max(-0.98, Math.min(0.98, worldX / halfW));
    const ny = Math.max(0.02, Math.min(0.98, (worldY + halfH) / pouchH));

    let thickFactor;
    if (ny > 0.88) thickFactor = 0.07;
    else if (ny > 0.82) thickFactor = 0.07 + ((0.88 - ny) / 0.06) * 0.24;
    else thickFactor = 0.31 + 0.74 * Math.pow(1 - ny / 0.82, 0.62);

    const edgePinch = Math.pow(Math.max(0, Math.cos(nx * (Math.PI / 2))), 0.42);
    const sideSeal = Math.abs(nx) > 0.90 ? 0.06 : 0.06 + 0.94 * edgePinch;
    const surfaceZ = halfD * thickFactor * sideSeal + 0.012;

    pos.setXYZ(i, worldX, worldY, sideSign * surfaceZ);
  }

  // Note: negating worldX when sideSign < 0 already flips triangle winding to face -Z cleanly.
  geo.computeVertexNormals();
  return geo;
}

// Sculpted horizontal 1g Alu-Foil Barista Stick Pack (115mm × 22mm visual ratio, slightly amplified for hero presence)
function createBaristaStickGeometry(length = 3.05, height = 0.82, depth = 0.26) {
  const geo = new THREE.BoxGeometry(length, height, depth, 44, 18, 4);
  const pos = geo.attributes.position;
  const halfL = length / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / halfL; // -1..1 along stick length
    const ny = y / halfH; // -1..1 top/bottom

    // Left/right crimped heat-seal ends (|nx| > 0.87) pinch completely flat with subtle vertical crimp ribs
    const absNx = Math.abs(nx);
    let lenProfile;
    if (absNx > 0.89) {
      const crimpRib = Math.sin(absNx * 165) * 0.05;
      lenProfile = 0.09 + crimpRib;
    } else if (absNx > 0.80) {
      const t = (0.89 - absNx) / 0.09;
      lenProfile = 0.09 + Math.sin(t * (Math.PI / 2)) * 0.91;
    } else {
      lenProfile = 1.0;
    }

    // Pillowed cross-section along stick height
    const crossSection = Math.pow(Math.max(0.05, Math.cos(ny * (Math.PI / 2))), 0.55);
    z = (z / halfD) * halfD * lenProfile * crossSection;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createStickFaceGeometry(length, height, depth, sideSign) {
  const geo = new THREE.PlaneGeometry(length * 0.985, height * 0.96, 42, 16);
  const pos = geo.attributes.position;
  const halfL = length / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const ly = pos.getY(i);
    const worldX = sideSign > 0 ? lx : -lx;
    const nx = Math.max(-0.99, Math.min(0.99, worldX / halfL));
    const ny = Math.max(-0.98, Math.min(0.98, ly / halfH));
    const absNx = Math.abs(nx);

    let lenProfile;
    if (absNx > 0.89) {
      lenProfile = 0.09 + Math.sin(absNx * 165) * 0.05;
    } else if (absNx > 0.80) {
      const t = (0.89 - absNx) / 0.09;
      lenProfile = 0.09 + Math.sin(t * (Math.PI / 2)) * 0.91;
    } else {
      lenProfile = 1.0;
    }

    const crossSection = Math.pow(Math.max(0.05, Math.cos(ny * (Math.PI / 2))), 0.55);
    const z = halfD * lenProfile * crossSection + 0.008;
    pos.setXYZ(i, worldX, ly, sideSign * z);
  }

  // Note: negating worldX when sideSign < 0 already flips triangle winding to face -Z cleanly.
  geo.computeVertexNormals();
  return geo;
}

function initTinHero3D() {
  const stage = document.getElementById('hero-3d-stage');
  const canvasMount = document.getElementById('hero-3d-canvas-wrap');
  const fallbackImg = document.getElementById('hero-3d-fallback');
  const editionSpecEl = document.getElementById('hero-3d-edition-spec');
  const indexCounterEl = document.getElementById('hero-slider-counter');
  const sliderTrack = document.getElementById('hero-product-slider');
  const prevBtn = document.getElementById('hero-slider-prev');
  const nextBtn = document.getElementById('hero-slider-next');
  const viewControlsWrap = document.getElementById('hero-view-controls');

  if (!stage || !canvasMount) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const productBtns = sliderTrack ? [...sliderTrack.querySelectorAll('[data-hero-product]')] : [];
  let activeIndex = 0;
  let renderer;

  function renderViewAngleButtons(cfg) {
    if (!viewControlsWrap || !cfg.views) return;
    viewControlsWrap.innerHTML = cfg.views
      .map(
        (v, idx) =>
          `<button type="button" class="view-angle-btn ${idx === 0 ? 'is-active' : ''}" data-tin-view="${v.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${v.label}</button>`
      )
      .join('');

    viewControlsWrap.querySelectorAll('[data-tin-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = cfg.views.find((v) => v.id === btn.dataset.tinView);
        if (!view) return;
        pauseAutoSpinTemporarily();
        const twoPi = Math.PI * 2;
        const baseTurns = Math.round((targetRotY - view.y) / twoPi) * twoPi;
        targetRotY = baseTurns + view.y;
        targetRotX = view.x;
        viewControlsWrap.querySelectorAll('[data-tin-view]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }

  function syncProductUI(idx, shouldScrollBtn = true) {
    activeIndex = (idx + HERO_PRODUCTS.length) % HERO_PRODUCTS.length;
    const cfg = HERO_PRODUCTS[activeIndex];

    productBtns.forEach((btn, i) => {
      const isMatch = i === activeIndex;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
      if (isMatch && shouldScrollBtn && sliderTrack) {
        const targetLeft = btn.offsetLeft - sliderTrack.clientWidth / 2 + btn.clientWidth / 2;
        sliderTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });

    if (editionSpecEl) editionSpecEl.textContent = cfg.spec;
    if (indexCounterEl) {
      indexCounterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(HERO_PRODUCTS.length).padStart(2, '0')}`;
    }

    renderViewAngleButtons(cfg);

    if (typeof window.syncHeroReserveEdition === 'function') {
      window.syncHeroReserveEdition(cfg.productId, cfg.variantIndex, cfg.priceUSD, cfg.ctaLabel);
    }
  }

  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    productBtns.forEach((btn, i) => btn.addEventListener('click', () => syncProductUI(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => syncProductUI(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => syncProductUI(activeIndex + 1));
    syncProductUI(0, false);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvasMount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = createStudioEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.36, 7.05);
  camera.lookAt(0, -0.02, 0);

  // Three-point warm sunlit studio lighting (vibrant on sunlit Colombo arch portal)
  scene.add(new THREE.AmbientLight(0xfff3de, 0.56));

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.15);
  keyLight.position.set(4.5, 5.2, 5.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe5b762, 1.45);
  rimLight.position.set(-5.2, 2.4, -3.4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffe1b0, 1.05, 16);
  fillLight.position.set(-3.2, -1.0, 4.4);
  scene.add(fillLight);

  const showcaseRoot = new THREE.Group();
  scene.add(showcaseRoot);

  // Soft daylight contact shadow grounded inside the sunlit arch
  const shadowMat = new THREE.MeshBasicMaterial({
    map: createContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.42
  });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.71;
  scene.add(shadowPlane);

  // Texture loader & cache
  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
  const texCache = {};

  function loadTex(url, isColor, repeatWrap = false) {
    if (!url) return Promise.resolve(null);
    const cacheKey = `${url}|${repeatWrap ? 'r' : 'c'}`;
    if (texCache[cacheKey]) return Promise.resolve(texCache[cacheKey]);
    return new Promise((resolve) => {
      loader.load(
        url,
        (tex) => {
          tex.anisotropy = maxAniso;
          tex.wrapS = repeatWrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.needsUpdate = true;
          texCache[cacheKey] = tex;
          resolve(tex);
        },
        undefined,
        () => resolve(null)
      );
    });
  }

  // Reusable cylinder can factory
  async function buildCylinderCanGroup(cfg) {
    const group = new THREE.Group();
    const R = cfg.radius || 0.90;
    const H = cfg.height || 2.94;
    const SEGS = 96;

    const [wrapTex, metalTex, roughTex] = await Promise.all([
      loadTex(cfg.wrapUrl, true, true),
      loadTex(cfg.metalMapUrl, false, true),
      loadTex(cfg.roughMapUrl, false, true)
    ]);

    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: wrapTex,
      metalnessMap: metalTex,
      roughnessMap: roughTex,
      bumpMap: metalTex,
      bumpScale: metalTex ? cfg.labelBumpScale : 0,
      metalness: cfg.labelMetalness,
      roughness: cfg.labelRoughness,
      envMapIntensity: 1.35
    });
    group.add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, H - 0.12, SEGS, 1, true), labelMat));

    const rimMat = new THREE.MeshStandardMaterial({
      color: cfg.rimColor,
      metalness: cfg.rimMetalness,
      roughness: cfg.rimRoughness,
      envMapIntensity: 1.5
    });
    const lidMat = new THREE.MeshStandardMaterial({
      color: cfg.lidColor,
      metalness: cfg.lidMetalness,
      roughness: cfg.lidRoughness,
      envMapIntensity: 1.2
    });

    const topRim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.008, 0.044, 24, SEGS), rimMat);
    topRim.rotation.x = Math.PI / 2;
    topRim.position.y = H / 2 - 0.044;
    group.add(topRim);

    const topCollar = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.02, R - 0.02, 0.09, SEGS), rimMat);
    topCollar.position.y = H / 2 - 0.07;
    group.add(topCollar);

    const topLid = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.065, R - 0.065, 0.04, SEGS), lidMat);
    topLid.position.y = H / 2 - 0.032;
    group.add(topLid);

    const topGroove = new THREE.Mesh(new THREE.TorusGeometry(R - 0.14, 0.008, 12, SEGS), rimMat);
    topGroove.rotation.x = Math.PI / 2;
    topGroove.position.y = H / 2 - 0.01;
    group.add(topGroove);

    const botRim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.006, 0.04, 24, SEGS), rimMat);
    botRim.rotation.x = Math.PI / 2;
    botRim.position.y = -H / 2 + 0.04;
    group.add(botRim);

    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.015, R - 0.015, 0.05, SEGS), rimMat);
    botCap.position.y = -H / 2 + 0.03;
    group.add(botCap);

    return group;
  }

  // Twin Reserve Duo (Gold + Kraft side-by-side)
  async function buildTwinDuoGroup() {
    const group = new THREE.Group();
    const [goldCan, kraftCan] = await Promise.all([
      buildCylinderCanGroup(HERO_PRODUCTS[0]),
      buildCylinderCanGroup(HERO_PRODUCTS[1])
    ]);
    goldCan.scale.setScalar(0.80);
    kraftCan.scale.setScalar(0.80);
    goldCan.position.set(-0.82, 0, 0.06);
    kraftCan.position.set(0.82, 0, -0.06);
    goldCan.rotation.y = Math.PI + 0.18;
    kraftCan.rotation.y = Math.PI - 0.22;
    group.add(goldCan, kraftCan);
    return group;
  }

  // Sculpted 3D Stand-Up Barrier Pouch with Front & Back Labels
  async function buildStandUpPouchGroup(cfg) {
    const group = new THREE.Group();
    const W = cfg.width;
    const H = cfg.height;
    const D = cfg.depth;

    const [frontTex, backTex, metalTex, roughTex] = await Promise.all([
      loadTex(cfg.frontUrl, true, false),
      loadTex(cfg.backUrl, true, false),
      loadTex(cfg.metalMapUrl, false, false),
      loadTex(cfg.roughMapUrl, false, false)
    ]);

    // Sculpted stand-up pouch shell
    const bodyMat = new THREE.MeshStandardMaterial({
      color: cfg.bodyColor,
      roughness: cfg.bodyRoughness,
      metalness: cfg.bodyMetalness,
      envMapIntensity: 1.1
    });
    const bodyMesh = new THREE.Mesh(createSculptedPouchGeometry(W, H, D), bodyMat);
    group.add(bodyMesh);

    // Front sticker (8:12 aspect applied cleanly below top zipper)
    const frontMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: frontTex,
      metalnessMap: metalTex,
      roughnessMap: roughTex,
      metalness: metalTex ? 0.88 : 0.05,
      roughness: roughTex ? 0.92 : 0.80,
      envMapIntensity: metalTex ? 1.35 : 0.9
    });
    const frontGeo = createConformingLabelGeometry(W * 0.78, H * 0.74, W, H, D, -H * 0.06, 1);
    group.add(new THREE.Mesh(frontGeo, frontMat));

    // Behind sticker (10:14 aspect — full Nutrition Facts, Sword Lion Seal & Barcode)
    const backMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: backTex,
      metalness: 0.06,
      roughness: 0.82,
      envMapIntensity: 0.9
    });
    const backGeo = createConformingLabelGeometry(W * 0.84, H * 0.77, W, H, D, -H * 0.05, -1);
    group.add(new THREE.Mesh(backGeo, backMat));

    return group;
  }

  // Sculpted 3D Trio of Metallic 1g Alu-Foil Barista Sticks
  async function buildBaristaSticksGroup(cfg) {
    const group = new THREE.Group();
    const [frontTex, backTex, metalTex, roughTex] = await Promise.all([
      loadTex(cfg.frontUrl, true, false),
      loadTex(cfg.backUrl, true, false),
      loadTex(cfg.metalMapUrl, false, false),
      loadTex(cfg.roughMapUrl, false, false)
    ]);

    const L = 3.0;
    const H = 0.84;
    const D = 0.25;

    const shellGeo = createBaristaStickGeometry(L, H, D);
    const frontGeo = createStickFaceGeometry(L, H, D, 1);
    const backGeo = createStickFaceGeometry(L, H, D, -1);

    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x2b1910,
      metalness: 0.55,
      roughness: 0.36,
      envMapIntensity: 1.4
    });

    const frontMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: frontTex,
      metalnessMap: metalTex,
      roughnessMap: roughTex,
      bumpMap: metalTex,
      bumpScale: 0.006,
      metalness: 0.90,
      roughness: 0.92,
      envMapIntensity: 1.45
    });

    const backMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: backTex,
      metalness: 0.35,
      roughness: 0.45,
      envMapIntensity: 1.2
    });

    const makeStick = () => {
      const s = new THREE.Group();
      s.add(new THREE.Mesh(shellGeo, shellMat));
      s.add(new THREE.Mesh(frontGeo, frontMat));
      s.add(new THREE.Mesh(backGeo, backMat));
      return s;
    };

    // Sculptural hero trio display: foreground main stick + two fanned companion sticks
    const heroStick = makeStick();
    heroStick.position.set(0, 0.02, 0.26);
    heroStick.rotation.z = 0.06;

    const upperStick = makeStick();
    upperStick.position.set(-0.08, 0.72, -0.18);
    upperStick.rotation.z = 0.24;
    upperStick.rotation.y = 0.14;

    const lowerStick = makeStick();
    lowerStick.position.set(0.10, -0.68, -0.22);
    lowerStick.rotation.z = -0.18;
    lowerStick.rotation.y = -0.14;

    group.add(heroStick, upperStick, lowerStick);
    return group;
  }

  // Preload textures for a product quietly in the background so auto-rotation never pops in
  function warmCacheProduct(idx) {
    const nextCfg = HERO_PRODUCTS[(idx + HERO_PRODUCTS.length) % HERO_PRODUCTS.length];
    if (!nextCfg) return;
    if (nextCfg.modelType === 'duo') {
      warmCacheProduct(0);
      warmCacheProduct(1);
      return;
    }
    if (nextCfg.wrapUrl) loadTex(nextCfg.wrapUrl, true, true);
    if (nextCfg.frontUrl) loadTex(nextCfg.frontUrl, true, false);
    if (nextCfg.backUrl) loadTex(nextCfg.backUrl, true, false);
    if (nextCfg.metalMapUrl) loadTex(nextCfg.metalMapUrl, false, nextCfg.modelType === 'tin');
    if (nextCfg.roughMapUrl) loadTex(nextCfg.roughMapUrl, false, nextCfg.modelType === 'tin');
  }

  // Model cache & automatic 8-product rotation state
  const AUTO_CYCLE_MS = 5500;
  const modelCache = {};
  let activeModelGroup = null;
  let loadToken = 0;
  let cycleElapsedMs = 0;
  let manualCyclePauseUntil = 0;

  async function showProductByIndex(idx, spinTransition = false) {
    syncProductUI(idx, true);
    cycleElapsedMs = 0;
    stage.style.setProperty('--cycle-progress', '0');

    const cfg = HERO_PRODUCTS[activeIndex];
    const token = ++loadToken;

    let meshGroup = modelCache[cfg.key];
    if (!meshGroup) {
      if (cfg.modelType === 'tin') meshGroup = await buildCylinderCanGroup(cfg);
      else if (cfg.modelType === 'duo') meshGroup = await buildTwinDuoGroup();
      else if (cfg.modelType === 'pouch') meshGroup = await buildStandUpPouchGroup(cfg);
      else if (cfg.modelType === 'sticks') meshGroup = await buildBaristaSticksGroup(cfg);
      modelCache[cfg.key] = meshGroup;
    }

    // Abort if user already slid to another item while loading
    if (token !== loadToken) return;

    if (activeModelGroup) {
      showcaseRoot.remove(activeModelGroup);
    }
    activeModelGroup = meshGroup;
    showcaseRoot.add(activeModelGroup);

    // Adjust contact shadow footprint per product type
    if (cfg.modelType === 'duo') {
      shadowPlane.scale.set(1.45, 0.95, 1);
      shadowPlane.position.y = -1.42;
    } else if (cfg.modelType === 'sticks') {
      shadowPlane.scale.set(1.38, 0.85, 1);
      shadowPlane.position.y = -1.48;
    } else if (cfg.modelType === 'pouch') {
      shadowPlane.scale.set(1.08, 0.78, 1);
      shadowPlane.position.y = -(cfg.height / 2) - 0.22;
    } else {
      shadowPlane.scale.set(1.0, 1.0, 1);
      shadowPlane.position.y = -((cfg.height || 2.94) / 2) - 0.24;
    }

    // Set smooth target orientation for this product's hero Front pose
    const frontView = cfg.views[0];
    if (spinTransition && !reducedMotion) {
      currentRotY = frontView.y - 1.35;
      targetRotY = frontView.y;
      targetRotX = frontView.x;
    } else {
      currentRotY = frontView.y;
      targetRotY = frontView.y;
      currentRotX = frontView.x;
      targetRotX = frontView.x;
    }

    showcaseRoot.rotation.y = currentRotY;
    showcaseRoot.rotation.x = currentRotX;
    renderer.render(scene, camera);

    // Quietly warm-cache the next SKU in the carousel for instant transitions
    setTimeout(() => warmCacheProduct(activeIndex + 1), 350);
  }

  // Rotation & drag spring physics
  let currentRotY = HERO_PRODUCTS[0].views[0].y;
  let targetRotY = HERO_PRODUCTS[0].views[0].y;
  let currentRotX = HERO_PRODUCTS[0].views[0].x;
  let targetRotX = HERO_PRODUCTS[0].views[0].x;

  let isDragging = false;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let hoverOffsetX = 0;
  let hoverOffsetY = 0;
  let autoSpinEnabled = !reducedMotion;
  let idleResumeTimer = null;
  let isVisible = true;
  let isDockInteracting = false;

  function pauseAutoSpinTemporarily(cycleHoldMs = 9000) {
    autoSpinEnabled = false;
    cycleElapsedMs = 0;
    manualCyclePauseUntil = performance.now() + cycleHoldMs;
    stage.style.setProperty('--cycle-progress', '0');
    if (idleResumeTimer) clearTimeout(idleResumeTimer);
    if (!reducedMotion) {
      idleResumeTimer = setTimeout(() => {
        autoSpinEnabled = true;
      }, 6500);
    }
  }

  const stageDock = stage.querySelector('.tin-stage-dock');
  if (stageDock) {
    stageDock.addEventListener('pointerenter', () => { isDockInteracting = true; });
    stageDock.addEventListener('pointerleave', () => { isDockInteracting = false; });
    stageDock.addEventListener('touchstart', () => { pauseAutoSpinTemporarily(7500); }, { passive: true });
    stageDock.addEventListener('focusin', () => { isDockInteracting = true; });
    stageDock.addEventListener('focusout', (e) => {
      if (!stageDock.contains(e.relatedTarget)) isDockInteracting = false;
    });
  }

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
      targetRotX = Math.max(-0.26, Math.min(0.40, targetRotX + dy * 0.0042));
      if (viewControlsWrap) {
        viewControlsWrap.querySelectorAll('[data-tin-view]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
      }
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
    manualCyclePauseUntil = Math.max(manualCyclePauseUntil, performance.now() + 7000);
  }
  domEl.addEventListener('pointerup', endDrag);
  domEl.addEventListener('pointercancel', endDrag);
  domEl.addEventListener('pointerleave', () => {
    hoverOffsetX = 0;
    hoverOffsetY = 0;
  });

  // Wire sliding product menu buttons + Prev/Next arrows + keyboard arrows
  productBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (idx === activeIndex) return;
      pauseAutoSpinTemporarily();
      showProductByIndex(idx, true);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      pauseAutoSpinTemporarily();
      showProductByIndex(activeIndex - 1, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      pauseAutoSpinTemporarily();
      showProductByIndex(activeIndex + 1, true);
    });
  }

  if (sliderTrack) {
    sliderTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        pauseAutoSpinTemporarily();
        showProductByIndex(activeIndex + 1, true);
        productBtns[activeIndex]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pauseAutoSpinTemporarily();
        showProductByIndex(activeIndex - 1, true);
        productBtns[activeIndex]?.focus();
      }
    });
  }

  function handleResize() {
    const rect = canvasMount.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    camera.aspect = w / h;
    camera.position.z = w < 360 ? 7.65 : w < 440 ? 7.15 : 7.05;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const ro = new ResizeObserver(handleResize);
  ro.observe(canvasMount);
  handleResize();

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(stage);
  }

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
    const rawDtMs = Math.max(0, Math.min(now - lastFrame, 1000));
    const dt = Math.min(rawDtMs / 1000, 0.05);
    lastFrame = now;
    const elapsed = (now - startTime) / 1000;

    if (autoSpinEnabled && !isDragging) {
      targetRotY += (rawDtMs / 1000) * 0.36;
    }

    // Automatic rotation through all 8 products when idle & visible (exact wall-clock cadence)
    if (!reducedMotion && !isDragging && !isDockInteracting && !document.hidden && now >= manualCyclePauseUntil) {
      cycleElapsedMs += rawDtMs;
      const progress = Math.min(1, cycleElapsedMs / AUTO_CYCLE_MS);
      stage.style.setProperty('--cycle-progress', progress.toFixed(4));
      if (cycleElapsedMs >= AUTO_CYCLE_MS) {
        cycleElapsedMs = 0;
        stage.style.setProperty('--cycle-progress', '0');
        showProductByIndex(activeIndex + 1, true);
      }
    }

    const ease = reducedMotion ? 0.28 : 0.085;
    currentRotY += (targetRotY + hoverOffsetX - currentRotY) * ease;
    currentRotX += (targetRotX + hoverOffsetY - currentRotX) * ease;

    showcaseRoot.rotation.y = currentRotY;
    showcaseRoot.rotation.x = currentRotX;
    showcaseRoot.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.042;

    renderer.render(scene, camera);
  }

  // Paint Product #1 (Gold Tin) instantaneously to match the 82KB preloaded transparent poster
  showProductByIndex(0, false).then(() => {
    showcaseRoot.position.y = 0;
    renderer.render(scene, camera);
    stage.classList.add('is-3d-ready');
    window.dispatchEvent(new CustomEvent('truebark:3d-ready'));
    requestAnimationFrame(animate);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTinHero3D);
} else {
  initTinHero3D();
}
