/**
 * True Bark Ceylon Cinnamon — Flagship Storefront Application
 * Borderless architectural catalog, live 3D hero sync, full-bleed craft
 * accordion controller, multi-currency cart drawer, and native dialog flows.
 */

// =============================================================================
// Product Catalog
// =============================================================================
const PRODUCTS = [
  {
    id: "true-bark-powder-gold-tin",
    name: "Gold Cylinder Tin",
    fullTitle: "Ceylon Cinnamon Powder — Gold Cylinder Tin",
    shortSpec: "100g Alba & C5 Powder · Matara Estate",
    subtitle: "100g Composite Cylinder Can (73×120mm) | Edition A · Dark Espresso & Gold",
    category: "tins",
    categoryName: "Cylinder Tins",
    rating: 4.99,
    reviewsCount: 219,
    description: "100% pure Alba & C5 grade Ceylon cinnamon stone-milled below 38°C into a velvety powder. Sealed inside our 73mm × 120mm (100g / 3.5oz) gold-rimmed composite cylinder can with Sri Lankan harvest lithography.",
    weight: "Net Wt 100g (3.5oz) · 73×120mm Can",
    coumarin: "Coumarin <0.003%",
    origin: "Matara Estate, Sri Lanka",
    image: "assets/images/web/gold-tin.webp",
    hoverImage: "assets/images/tin-wrap-gold-3d.webp",
    hoverContain: true,
    gallery: [
      "assets/images/web/gold-tin.webp",
      "assets/labels/Official_Can_Label_245x119mm_Edition_A_Gold.jpg",
      "assets/labels/Label_3_Cylindrical_Tins_Mockup_UHD.jpg",
      "assets/images/gold-tin-square.jpg"
    ],
    variants: [
      { id: "gold-tin-125mm", shortLabel: "100g Tin", name: "100g Gold Cylinder Tin (73×120mm)", price: 19.00, subPrice: 16.15 },
      { id: "gold-tin-50g", shortLabel: "50g Tin", name: "50g Gold Cylinder Tin (19 Servings)", price: 12.50, subPrice: 10.63 },
      { id: "gold-tin-duo", shortLabel: "2-Pack", name: "2-Pack 100g Gold Tins (200g — Save $4)", price: 34.00, subPrice: 28.90 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-powder-brown-tin",
    name: "Kraft Cylinder Tin",
    fullTitle: "Ceylon Cinnamon Powder — Artisan Kraft Cylinder Tin",
    shortSpec: "100g Alba & C5 Powder · Galle Estate",
    subtitle: "100g Composite Cylinder Can (73×120mm) | Edition B · Matte Caramel Kraft",
    category: "tins",
    categoryName: "Cylinder Tins",
    rating: 4.96,
    reviewsCount: 142,
    description: "Warm caramel Kraft composite cylinder can (73mm × 120mm, 100g / 3.5oz) finished with matte black lid and base rims and espresso botanical woodcut engravings. Filled with cold-stone milled pure Sri Lankan Ceylon cinnamon.",
    weight: "Net Wt 100g (3.5oz) · 73×120mm Can",
    coumarin: "Coumarin <0.003%",
    origin: "Galle Region, Sri Lanka",
    image: "assets/images/web/kraft-tin.webp",
    hoverImage: "assets/images/tin-wrap-kraft-3d.webp",
    hoverContain: true,
    gallery: [
      "assets/images/web/kraft-tin.webp",
      "assets/labels/Official_Can_Label_245x119mm_Edition_B_Kraft.jpg",
      "assets/labels/Label_3_Cylindrical_Tins_Mockup_UHD.jpg",
      "assets/images/brown-tin-square.jpg"
    ],
    variants: [
      { id: "brown-tin-125mm", shortLabel: "100g Tin", name: "100g Kraft Cylinder Tin (73×120mm)", price: 17.00, subPrice: 14.45 },
      { id: "brown-tin-50g", shortLabel: "50g Tin", name: "50g Kraft Cylinder Tin (19 Servings)", price: 11.50, subPrice: 9.78 },
      { id: "brown-tin-refill", shortLabel: "2-Pack", name: "2-Pack 100g Kraft Tins (200g — Save $4)", price: 30.00, subPrice: 25.50 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-tins-duo",
    name: "Twin Reserve Duo",
    fullTitle: "100g Cylinder Tins — Twin Reserve Duo",
    shortSpec: "Gold + Kraft Editions · 200g Set",
    subtitle: "Gold-Rim Dark Espresso Can + Black-Rim Artisan Kraft Can (2× 100g)",
    category: "tins",
    categoryName: "Cylinder Tins",
    rating: 5.00,
    reviewsCount: 98,
    description: "The complete keepsake reserve pairing both our Gold-Rimmed Dark Espresso Cylinder Can and Black-Rimmed Artisan Kraft Cylinder Can (73mm × 120mm composite cans).",
    weight: "Twin Set: 2× 100g (200g Total)",
    coumarin: "Coumarin <0.003%",
    origin: "Matara & Galle Reserve, Sri Lanka",
    image: "assets/images/web/twin-duo.webp",
    hoverImage: "assets/labels/Label_3_Cylindrical_Tins_Mockup_UHD.jpg",
    gallery: [
      "assets/images/web/twin-duo.webp",
      "assets/labels/Label_3_Cylindrical_Tins_Mockup_UHD.jpg",
      "assets/labels/Official_Can_Label_245x119mm_Edition_A_Gold.jpg",
      "assets/labels/Official_Can_Label_245x119mm_Edition_B_Kraft.jpg"
    ],
    variants: [
      { id: "tall-125mm-set", shortLabel: "2× 100g", name: "Twin Reserve Duo (1 Gold + 1 Kraft 100g)", price: 32.00, subPrice: 27.20 },
      { id: "tin-50g-twin-set", shortLabel: "2× 50g", name: "50g Twin Trial Duo (1 Gold + 1 Kraft 50g)", price: 21.00, subPrice: 17.85 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-powder-50g-tin",
    name: "50g Keepsake Tin",
    fullTitle: "Ceylon Cinnamon Powder — 50g Keepsake Cylinder Tin",
    shortSpec: "50g Discovery Can · 19 Servings",
    subtitle: "50g Composite Cylinder Can | Heritage Lithography in Gold & Kraft",
    category: "tins",
    categoryName: "Cylinder Tins",
    rating: 4.99,
    reviewsCount: 76,
    description: "Our 50g (1.76oz / 19 servings) keepsake composite cylinder tin filled with cold-stone milled Alba & C5 Ceylon cinnamon powder—sized for home espresso bars, gifting, or first-time discovery.",
    weight: "Net Wt 50g (1.76oz) · 19 Servings",
    coumarin: "Coumarin <0.003%",
    origin: "Matara & Galle Estates, Sri Lanka",
    image: "assets/images/web/tin-50g-gold.webp",
    hoverImage: "assets/images/web/tin-50g-kraft.webp",
    gallery: [
      "assets/images/web/tin-50g-gold.webp",
      "assets/labels/TrueBark_Cinnamon_Powder_50g_Tin_245x119mm_EditionA_Gold.jpg",
      "assets/labels/TrueBark_Cinnamon_Powder_50g_Tin_245x119mm_EditionB_Kraft.jpg",
      "assets/images/web/tin-50g-kraft.webp"
    ],
    variants: [
      { id: "tin-50g-edition-a-gold", shortLabel: "Gold", name: "50g Gold Cylinder Tin (Edition A)", price: 12.50, subPrice: 10.63 },
      { id: "tin-50g-edition-b-kraft", shortLabel: "Kraft", name: "50g Artisan Kraft Tin (Edition B)", price: 11.50, subPrice: 9.78 },
      { id: "tin-50g-duo-bundle", shortLabel: "Duo", name: "50g Twin Duo (1 Gold + 1 Kraft)", price: 21.00, subPrice: 17.85 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-cinnamon-pouch-100g",
    name: "100g Eco-Refill Pouch",
    fullTitle: "Ceylon Cinnamon Powder — 100g Eco-Refill Window Pouch",
    shortSpec: "100g Barrier Window Pouch · Tin Refill",
    subtitle: "100g Resealable Stand-Up Pouch (15×24×3cm) | Kraft & Dark Gold",
    category: "pouches",
    categoryName: "Window Pouches",
    rating: 4.99,
    reviewsCount: 164,
    description: "100% pure Sri Lankan Alba & C5 Ceylon cinnamon stone-milled into a fine, aromatic powder. Sealed in an airtight 15×24×3cm resealable stand-up window pouch designed to replenish your keepsake True Bark Cylinder Tin.",
    weight: "Net Wt 100g (3.5oz) · 15×24×3cm Pouch",
    coumarin: "Coumarin <0.004%",
    origin: "Matara & Galle Highlands, Sri Lanka",
    image: "assets/images/web/pouch-100g-kraft.webp",
    hoverImage: "assets/images/web/pouch-100g-gold.webp",
    gallery: [
      "assets/images/web/pouch-100g-kraft.webp",
      "assets/images/web/pouch-100g-gold.webp",
      "assets/labels/Official_Front_Sticker_8x12cm_100g_Kraft.jpg",
      "assets/labels/Official_Behind_Sticker_10x14cm_100g_Kraft.jpg",
      "assets/labels/Official_Front_Sticker_8x12cm_100g_Gold.jpg"
    ],
    variants: [
      { id: "cinnamon-pouch-100g", shortLabel: "Kraft", name: "100g Window Pouch — Artisan Kraft", price: 15.00, subPrice: 12.75 },
      { id: "cinnamon-pouch-100g-gold", shortLabel: "Gold", name: "100g Window Pouch — Dark Gold Edition", price: 15.00, subPrice: 12.75 },
      { id: "cinnamon-pouch-200g", shortLabel: "2-Pack", name: "2-Pack 100g Pouches (200g — Save $3)", price: 27.00, subPrice: 22.95 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-cinnamon-pouch-50g",
    name: "50g Window Pouch",
    fullTitle: "Ceylon Cinnamon Powder — 50g Window Pouch",
    shortSpec: "50g Resealable Barrier Pouch · Alba & C5",
    subtitle: "50g Stand-Up Window Pouch (12×20×2cm) | Kraft & Dark Gold",
    category: "pouches",
    categoryName: "Window Pouches",
    rating: 4.98,
    reviewsCount: 118,
    description: "Single-origin Sri Lankan Ceylon cinnamon powder sealed in an airtight 12×20×2cm (50g / 1.76oz) resealable stand-up window pouch with our unified Sri Lankan woodcut label.",
    weight: "Net Wt 50g (1.76oz) · 12×20×2cm Pouch",
    coumarin: "Coumarin <0.004%",
    origin: "Southern Coast, Sri Lanka",
    image: "assets/images/web/pouch-50g-kraft.webp",
    hoverImage: "assets/images/web/pouch-50g-gold.webp",
    gallery: [
      "assets/images/web/pouch-50g-kraft.webp",
      "assets/images/web/pouch-50g-gold.webp",
      "assets/labels/Official_Front_Sticker_8x12cm_50g_Kraft.jpg",
      "assets/labels/Official_Behind_Sticker_10x14cm_50g_Kraft.jpg"
    ],
    variants: [
      { id: "cinnamon-pouch-50g", shortLabel: "Kraft", name: "50g Window Pouch — Artisan Kraft", price: 11.00, subPrice: 9.35 },
      { id: "cinnamon-pouch-50g-gold", shortLabel: "Gold", name: "50g Window Pouch — Dark Gold Edition", price: 11.00, subPrice: 9.35 },
      { id: "cinnamon-pouch-50g-3pack", shortLabel: "3-Pack", name: "3-Pack 50g Pouches (150g — Save $4)", price: 29.00, subPrice: 24.65 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-alba-quills-pouch-50g",
    name: "Alba Whole Quills",
    fullTitle: "Ceylon Cinnamon Alba Quills — 50g Whole Sticks Pouch",
    shortSpec: "50g Hand-Rolled 0.3mm Quills · Matara",
    subtitle: "50g Stand-Up Pouch | Hand-Rolled Paper-Thin Alba Grade Quills",
    category: "pouches",
    categoryName: "Pouches & Quills",
    rating: 5.00,
    reviewsCount: 92,
    description: "Slender, multi-layered 0.3mm inner-bark Alba grade Ceylon cinnamon quills hand-rolled by southern Sri Lankan master peelers. Sealed in an airtight 50g pouch for simmering in chai, steeping pour-over grounds, or infusing syrups.",
    weight: "Net Wt 50g (1.76oz) · Whole Alba Quills",
    coumarin: "Coumarin <0.003%",
    origin: "Matara Estate, Sri Lanka",
    image: "assets/images/web/alba-quills.webp",
    hoverImage: "assets/images/web/craft-02-cambium.webp",
    gallery: [
      "assets/images/web/alba-quills.webp",
      "assets/labels/TrueBark_Cinnamon_Sticks_50g_Pouch_Front_8x12cm_EditionA_Gold.jpg",
      "assets/labels/TrueBark_Cinnamon_Sticks_50g_Pouch_Front_8x12cm_EditionB_Kraft.jpg"
    ],
    variants: [
      { id: "alba-quills-50g-gold", shortLabel: "Gold 50g", name: "50g Alba Quills Pouch — Dark Gold Edition", price: 14.00, subPrice: 11.90 },
      { id: "alba-quills-50g-kraft", shortLabel: "Kraft 50g", name: "50g Alba Quills Pouch — Artisan Kraft", price: 14.00, subPrice: 11.90 },
      { id: "alba-quills-100g-2pack", shortLabel: "2-Pack", name: "2-Pack Alba Quills Pouches (100g — Save $3)", price: 25.00, subPrice: 21.25 }
    ],
    defaultVariantIndex: 0
  },
  {
    id: "true-bark-sugar-mix",
    name: "1g Barista Foil Sticks",
    fullTitle: "Ceylon Cinnamon — 1g Barista Foil Sticks",
    shortSpec: "60-Mesh Single-Serve · Nitrogen-Flushed",
    subtitle: "1g Single-Serve Alu-Foil Sticks (52×115mm) | Pure Alba & C5",
    category: "sticks",
    categoryName: "Barista Sticks",
    rating: 4.98,
    reviewsCount: 184,
    description: "Micro-milled pure Ceylon cinnamon (1g / 0.035 oz / ½ tsp single-serve dose) sealed in nitrogen-flushed Alu-foil sticks. Suspends silkily into espresso crema, lattes, and morning oats without sediment.",
    weight: "1g per stick · 52×115mm Barrier Foil",
    coumarin: "Coumarin <0.004%",
    origin: "Southern Coast, Sri Lanka",
    image: "assets/images/web/sticks-box.webp",
    hoverImage: "assets/images/web/barista-macro.webp",
    gallery: [
      "assets/images/web/sticks-box.webp",
      "assets/images/web/barista-macro.webp",
      "assets/images/sachet-supplier-ortho.jpg",
      "assets/images/sugar-mix-sachets.jpg"
    ],
    variants: [
      { id: "box-25", shortLabel: "25 Sticks", name: "Box of 25 Sticks (25g)", price: 22.00, subPrice: 18.70 },
      { id: "box-50", shortLabel: "50 Sticks", name: "Cafe Box of 50 (50g — Save $6)", price: 36.00, subPrice: 30.60 },
      { id: "sample-10", shortLabel: "10-Pack", name: "10-Pack Sampler (10g)", price: 9.50, subPrice: 8.08 }
    ],
    defaultVariantIndex: 0
  }
];

const cardSelectedVariants = {
  "true-bark-powder-gold-tin": 0,
  "true-bark-powder-brown-tin": 0,
  "true-bark-tins-duo": 0,
  "true-bark-powder-50g-tin": 0,
  "true-bark-cinnamon-pouch-100g": 0,
  "true-bark-cinnamon-pouch-50g": 0,
  "true-bark-alba-quills-pouch-50g": 0,
  "true-bark-sugar-mix": 0
};

// =============================================================================
// Currencies & Exchange Rates
// =============================================================================
const CURRENCIES = {
  USD: { symbol: "$", rate: 1.0, threshold: 45.0 },
  EUR: { symbol: "€", rate: 0.92, threshold: 42.0 },
  GBP: { symbol: "£", rate: 0.78, threshold: 38.0 },
  CAD: { symbol: "CA$", rate: 1.36, threshold: 60.0 }
};

let currentCurrency = "USD";

// =============================================================================
// Application State
// =============================================================================
let cart = [];
let appliedPromo = null;
let activeFilter = "all";
let currentModalProduct = null;
let currentModalVariantIndex = 0;
let currentModalPurchasePlan = "onetime";
let selectedShippingSpeed = "standard";

let heroActiveProductId = "true-bark-powder-gold-tin";
let heroActiveVariantIndex = 0;
let heroActivePriceUSD = 19.0;

const SVG_ICONS = {
  bag: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
  check: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
};

// =============================================================================
// Analytics & Attribution Event Bridge (GA4 / Meta Pixel / GTM DataLayer)
// =============================================================================
const GA4_EVENT_MAP = {
  ViewContent: "view_item",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  Purchase: "purchase",
  Lead: "generate_lead"
};

window.__trueBarkEvents = window.__trueBarkEvents || [];

function trackTrueBarkEvent(eventName, payload = {}) {
  const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
  const convertedValue = typeof payload.value === "number"
    ? Number((payload.value * curr.rate).toFixed(2))
    : undefined;

  const eventRecord = {
    event: eventName,
    currency: currentCurrency,
    ...(convertedValue !== undefined ? { value: convertedValue } : {}),
    ...payload,
    ...(convertedValue !== undefined ? { value: convertedValue } : {}),
    timestamp: new Date().toISOString()
  };

  window.__trueBarkEvents.push(eventRecord);

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: GA4_EVENT_MAP[eventName] || eventName,
      ecommerce: eventRecord
    });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", GA4_EVENT_MAP[eventName] || eventName, {
      currency: eventRecord.currency,
      value: eventRecord.value,
      transaction_id: eventRecord.orderId,
      items: eventRecord.items || (eventRecord.id ? [{
        item_id: eventRecord.id,
        item_name: eventRecord.name || eventRecord.id,
        item_variant: eventRecord.variant,
        quantity: eventRecord.quantity || 1,
        price: eventRecord.value
      }] : undefined)
    });
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", eventName, {
      currency: eventRecord.currency,
      value: eventRecord.value,
      content_name: eventRecord.name || eventRecord.source,
      content_ids: eventRecord.id ? [eventRecord.id] : undefined,
      content_type: eventRecord.id ? "product" : undefined
    });
  }
}

window.trackTrueBarkEvent = trackTrueBarkEvent;

// =============================================================================
// Initialization
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage();
  initCurrencySelector();
  renderProductGrid();
  updateCartUI();
  setupDialogPolyfillFallbacks();
  setupEventListeners();
  initImageAccordion();
  initHeroVideoControls();
  syncStaticPrices();
});

function initHeroVideoControls() {
  const video = document.getElementById("hero-video");
  const playBtn = document.getElementById("video-play-btn");
  const muteBtn = document.getElementById("video-mute-btn");
  if (!video) return;

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let videoLoaded = false;

  function loadAndPlayVideo() {
    if (videoLoaded) return;
    videoLoaded = true;
    const src = video.dataset.src;
    if (src && !video.querySelector("source")) {
      const source = document.createElement("source");
      source.src = src;
      source.type = "video/mp4";
      video.appendChild(source);
      video.preload = "auto";
      video.load();
    }
    const p = video.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  if (reducedMotion) {
    if (playBtn) playBtn.textContent = "Play Film";
  } else {
    // Wait until 3D tin finishes first paint (or max 550ms) so the 10MB MP4 never delays the 3D hero
    const startAmbientFilm = () => loadAndPlayVideo();
    window.addEventListener("truebark:3d-ready", startAmbientFilm, { once: true });
    setTimeout(startAmbientFilm, 550);
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (!videoLoaded || video.paused) {
        loadAndPlayVideo();
        playBtn.textContent = "Pause Film";
      } else {
        video.pause();
        playBtn.textContent = "Play Film";
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      muteBtn.textContent = video.muted ? "Muted" : "Sound On";
    });
  }
}

// =============================================================================
// Interactive 3D Hero Sync & Reserve Action
// =============================================================================
function syncHeroReserveEdition(productId, variantIndex, priceUSD, ctaLabel) {
  heroActiveProductId = productId;
  heroActiveVariantIndex = variantIndex;
  heroActivePriceUSD = priceUSD;
  const labelEl = document.getElementById("hero-reserve-label");
  if (labelEl && ctaLabel) {
    labelEl.textContent = ctaLabel;
  }
  const priceEl = document.getElementById("hero-reserve-price");
  if (priceEl) {
    priceEl.textContent = formatPrice(priceUSD);
  }
}
window.syncHeroReserveEdition = syncHeroReserveEdition;

function reserveHeroTin() {
  quickAddProductVariant(heroActiveProductId, heroActiveVariantIndex);
}

function quickAddProductVariant(productId, variantIndex = 0) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const variant = product.variants[variantIndex] || product.variants[0];

  addToCart({
    productId: product.id,
    name: product.fullTitle || product.name,
    variantId: variant.id,
    variantName: variant.name,
    image: product.image,
    price: variant.price,
    isSubscription: false,
    quantity: 1
  });

  openCartDrawer();
}

// =============================================================================
// Full-Bleed Craft Image Accordion Controller (signature-web-effects)
// =============================================================================
function initImageAccordion() {
  const rootEl = document.querySelector("[data-image-accordion]");
  if (!rootEl) return;

  const panels = [...rootEl.querySelectorAll(".acc-panel")];
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function setActive(index) {
    panels.forEach((p, i) => {
      const active = i === index;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-expanded", String(active));
    });
  }

  panels.forEach((panel, idx) => {
    if (canHover) {
      panel.addEventListener("pointerenter", () => setActive(idx));
    }
    panel.addEventListener("click", () => setActive(idx));
    panel.addEventListener("focus", () => setActive(idx));
    panel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = (idx + 1) % panels.length;
        setActive(next);
        panels[next].focus();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = (idx - 1 + panels.length) % panels.length;
        setActive(prev);
        panels[prev].focus();
      }
    });
  });

  setActive(0);
}

// =============================================================================
// Dialog Fallbacks for closedby="any"
// =============================================================================
function setupDialogPolyfillFallbacks() {
  const dialogs = document.querySelectorAll("dialog");
  dialogs.forEach((dialog) => {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) dialog.close();
      });
    }
  });
}

// =============================================================================
// Currency Formatting
// =============================================================================
function formatPrice(amountUSD) {
  const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
  const converted = amountUSD * curr.rate;
  return `${curr.symbol}${converted.toFixed(2)}`;
}

function formatPriceCompact(amountUSD) {
  const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
  const converted = amountUSD * curr.rate;
  return Number.isInteger(converted) ? `${curr.symbol}${converted}` : `${curr.symbol}${converted.toFixed(2)}`;
}

function syncStaticPrices() {
  const priceEl = document.getElementById("hero-reserve-price");
  if (priceEl) priceEl.textContent = formatPrice(heroActivePriceUSD);

  document.querySelectorAll("[data-price-usd]").forEach((el) => {
    const usd = parseFloat(el.dataset.priceUsd);
    if (!Number.isNaN(usd)) {
      el.textContent = el.classList.contains("edition-price")
        ? formatPriceCompact(usd)
        : formatPrice(usd);
    }
  });
}

function initCurrencySelector() {
  const select = document.getElementById("currency-select");
  if (!select) return;

  select.addEventListener("change", (e) => {
    currentCurrency = e.target.value;
    const curr = CURRENCIES[currentCurrency];
    const thresholdElem = document.getElementById("bar-free-ship-threshold");
    if (thresholdElem) {
      thresholdElem.textContent = `${curr.symbol}${curr.threshold.toFixed(0)}`;
    }
    syncStaticPrices();
    renderProductGrid();
    updateCartUI();
    showToast(`Currency switched to ${currentCurrency}`);
  });
}

// =============================================================================
// Borderless Architectural Catalog Rendering
// =============================================================================
function buildProductCardHTML(product) {
  const selectedVIndex = cardSelectedVariants[product.id] ?? product.defaultVariantIndex;
  const activeVariant = product.variants[selectedVIndex] || product.variants[0];

  return `
    <article class="harvest-item" data-product-id="${product.id}">
      <div class="harvest-media" onclick="openProductModal('${product.id}')">
        <img
          src="${product.image}"
          alt="${product.fullTitle || product.name}"
          class="harvest-img harvest-img--primary"
          loading="lazy"
          decoding="async">
        ${product.hoverImage ? `
          <img
            src="${product.hoverImage}"
            alt=""
            aria-hidden="true"
            class="harvest-img harvest-img--hover ${product.hoverContain ? 'is-contain' : ''}"
            loading="lazy"
            decoding="async">
        ` : ''}
        <button class="harvest-inspect-btn" type="button" onclick="event.stopPropagation(); openProductModal('${product.id}')">
          Quick View
        </button>
      </div>

      <div class="harvest-meta">
        <div class="harvest-title-row">
          <h3 class="harvest-name">
            <button type="button" class="harvest-name-btn" onclick="openProductModal('${product.id}')">${product.name}</button>
          </h3>
          <span class="harvest-price mono-num">${formatPrice(activeVariant.price)}</span>
        </div>

        <p class="harvest-spec">${product.shortSpec}</p>

        <div class="harvest-controls">
          <div class="harvest-variants" role="group" aria-label="Choose ${product.name} option">
            ${product.variants.map((v, idx) => `
              <button
                type="button"
                class="variant-opt ${idx === selectedVIndex ? 'is-selected' : ''}"
                aria-pressed="${idx === selectedVIndex ? 'true' : 'false'}"
                onclick="selectCardVariant('${product.id}', ${idx})">
                ${v.shortLabel}
              </button>
            `).join("")}
          </div>

          <button type="button" class="harvest-add-btn" onclick="quickAddToCartSelected('${product.id}', 1)">
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProductGrid() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = activeFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = filtered.map(buildProductCardHTML).join("");
}

function selectCardVariant(productId, variantIndex) {
  cardSelectedVariants[productId] = variantIndex;
  renderProductGrid();
}

function quickAddToCartSelected(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const selectedVIndex = cardSelectedVariants[productId] ?? product.defaultVariantIndex;
  const variant = product.variants[selectedVIndex] || product.variants[0];

  addToCart({
    productId: product.id,
    name: product.fullTitle || product.name,
    variantId: variant.id,
    variantName: variant.name,
    image: product.image,
    price: variant.price,
    isSubscription: false,
    quantity: qty
  });

  openCartDrawer();
}

function filterCategory(cat) {
  activeFilter = cat;
  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach((t) => {
    const match = t.dataset.filter === cat;
    t.classList.toggle("active", match);
    t.setAttribute("aria-selected", String(match));
  });
  renderProductGrid();
  const target = document.getElementById("quick-order-section");
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

// =============================================================================
// Quick-View Modal Controller
// =============================================================================
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  currentModalProduct = product;
  currentModalVariantIndex = cardSelectedVariants[productId] ?? 0;
  currentModalPurchasePlan = "onetime";

  const dialog = document.getElementById("product-quick-view-dialog");
  const imgElem = document.getElementById("modal-product-img");
  const titleElem = document.getElementById("modal-product-title");
  const subElem = document.getElementById("modal-product-subtitle");
  const ratingElem = document.getElementById("modal-product-rating");
  const descElem = document.getElementById("modal-product-desc");
  const originElem = document.getElementById("modal-product-origin");
  const coumarinElem = document.getElementById("modal-product-coumarin");
  const chipsContainer = document.getElementById("modal-variant-chips");
  const qtyInput = document.getElementById("modal-qty-input");

  imgElem.src = product.image;
  imgElem.alt = product.fullTitle || product.name;
  titleElem.textContent = product.fullTitle || product.name;
  if (subElem) subElem.textContent = product.subtitle;
  if (originElem) originElem.textContent = product.origin;
  if (coumarinElem) coumarinElem.textContent = product.coumarin;
  ratingElem.textContent = `${product.rating.toFixed(2)} (${product.reviewsCount} verified reviews)`;
  descElem.textContent = product.description;
  if (qtyInput) qtyInput.value = 1;

  chipsContainer.innerHTML = product.variants.map((v, idx) => `
    <button type="button" class="variant-chip ${idx === currentModalVariantIndex ? 'active' : ''}" onclick="selectModalVariant(${idx})">
      ${v.name}
    </button>
  `).join("");

  updateModalPriceDisplays();

  const onetimeRadio = document.querySelector('input[name="purchase_plan"][value="onetime"]');
  if (onetimeRadio) onetimeRadio.checked = true;
  const planOnetime = document.getElementById("plan-onetime");
  const planSub = document.getElementById("plan-sub");
  if (planOnetime) planOnetime.classList.add("selected");
  if (planSub) planSub.classList.remove("selected");

  const thumbsContainer = document.getElementById("modal-thumbnails");
  if (thumbsContainer && product.gallery && product.gallery.length > 1) {
    thumbsContainer.innerHTML = product.gallery.map((imgSrc, idx) => `
      <button type="button" class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" onclick="setModalMainImg('${imgSrc}', this)" aria-label="View photo ${idx + 1}">
        <img src="${imgSrc}" alt="${product.name} photo ${idx + 1}" loading="lazy">
      </button>
    `).join("");
    thumbsContainer.style.display = "flex";
  } else if (thumbsContainer) {
    thumbsContainer.style.display = "none";
  }

  const viewedVariant = product.variants[currentModalVariantIndex] || product.variants[0];
  trackTrueBarkEvent("ViewContent", {
    id: product.id,
    name: product.fullTitle || product.name,
    variant: viewedVariant ? viewedVariant.id : undefined,
    value: viewedVariant ? viewedVariant.price : undefined
  });

  dialog.showModal();
}

function setModalMainImg(src, btnElem) {
  const imgElem = document.getElementById("modal-product-img");
  if (imgElem) imgElem.src = src;
  document.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
  if (btnElem) btnElem.classList.add("active");
}

function closeProductModal() {
  const dialog = document.getElementById("product-quick-view-dialog");
  if (dialog) dialog.close();
}

function selectModalVariant(index) {
  currentModalVariantIndex = index;
  const chips = document.querySelectorAll("#modal-variant-chips .variant-chip");
  chips.forEach((c, idx) => c.classList.toggle("active", idx === index));
  updateModalPriceDisplays();
}

function handlePlanChange(plan) {
  currentModalPurchasePlan = plan;
  const onetimeWrap = document.getElementById("plan-onetime");
  const subWrap = document.getElementById("plan-sub");
  if (onetimeWrap) onetimeWrap.classList.toggle("selected", plan === "onetime");
  if (subWrap) subWrap.classList.toggle("selected", plan === "subscribe");
  updateModalPriceDisplays();
}

function updateModalPriceDisplays() {
  if (!currentModalProduct) return;
  const variant = currentModalProduct.variants[currentModalVariantIndex];
  const onetimePriceElem = document.getElementById("plan-onetime-price");
  const subPriceElem = document.getElementById("plan-sub-price");
  const mainPriceElem = document.getElementById("modal-product-price");
  const btnPriceElem = document.getElementById("modal-btn-price");

  onetimePriceElem.textContent = formatPrice(variant.price);
  subPriceElem.textContent = formatPrice(variant.subPrice);

  const activePrice = currentModalPurchasePlan === "subscribe" ? variant.subPrice : variant.price;
  mainPriceElem.textContent = formatPrice(activePrice);
  btnPriceElem.textContent = formatPrice(activePrice);
}

function incrementModalQty() {
  const input = document.getElementById("modal-qty-input");
  input.value = parseInt(input.value || 1, 10) + 1;
}

function decrementModalQty() {
  const input = document.getElementById("modal-qty-input");
  const val = parseInt(input.value || 1, 10);
  if (val > 1) input.value = val - 1;
}

function addToCartFromModal() {
  if (!currentModalProduct) return;
  const qty = parseInt(document.getElementById("modal-qty-input").value || 1, 10);
  const variant = currentModalProduct.variants[currentModalVariantIndex];
  const isSubscription = currentModalPurchasePlan === "subscribe";

  addToCart({
    productId: currentModalProduct.id,
    name: currentModalProduct.fullTitle || currentModalProduct.name,
    variantId: variant.id,
    variantName: variant.name,
    image: currentModalProduct.image,
    price: isSubscription ? variant.subPrice : variant.price,
    isSubscription,
    quantity: qty
  });

  closeProductModal();
  openCartDrawer();
}

// =============================================================================
// Cart Logic & Persistence
// =============================================================================
function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("truebark_cart");
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem("truebark_cart", JSON.stringify(cart));
  } catch (e) {}
}

function addToCart(item) {
  const existingIndex = cart.findIndex(
    (ci) => ci.productId === item.productId && ci.variantId === item.variantId && ci.isSubscription === item.isSubscription
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveCartToStorage();
  updateCartUI();
  bumpCartIcon();
  trackTrueBarkEvent("AddToCart", {
    id: item.productId,
    name: item.name,
    variant: item.variantId,
    quantity: item.quantity,
    isSubscription: Boolean(item.isSubscription),
    value: item.price * item.quantity
  });
  showToast(`Added ${item.quantity}x ${item.name}`);
}

function updateCartItemQty(index, change) {
  if (!cart[index]) return;
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCartToStorage();
  updateCartUI();
}

function removeCartItem(index) {
  if (!cart[index]) return;
  const removed = cart.splice(index, 1)[0];
  saveCartToStorage();
  updateCartUI();
  showToast(`Removed ${removed.name}`);
}

function updateCartUI() {
  const counter = document.getElementById("cart-counter");
  const drawerCount = document.getElementById("drawer-item-count");
  const itemsContainer = document.getElementById("cart-items-container");
  const subtotalElem = document.getElementById("cart-subtotal");
  const totalElem = document.getElementById("cart-total");
  const freeShipText = document.getElementById("shipping-status-text");
  const freeShipFill = document.getElementById("shipping-bar-fill");
  const discountRow = document.getElementById("discount-row");
  const discountVal = document.getElementById("cart-discount");
  const discountLabel = document.getElementById("discount-code-label");
  const stickyBarItems = document.getElementById("sticky-bar-items");
  const stickyBarTotal = document.getElementById("sticky-bar-total");

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  if (counter) counter.textContent = totalItems;
  if (drawerCount) drawerCount.textContent = `(${totalItems} item${totalItems === 1 ? '' : 's'})`;

  if (cart.length === 0) {
    if (itemsContainer) {
      itemsContainer.innerHTML = `
        <div class="cart-empty-state">
          <div class="empty-icon" aria-hidden="true">${SVG_ICONS.bag}</div>
          <p>Your bag is currently empty.</p>
          <a href="#quick-order-section" class="btn-obsidian btn-sm" onclick="closeCartDrawer()">Explore Harvests</a>
        </div>
      `;
    }
    if (subtotalElem) subtotalElem.textContent = formatPrice(0);
    if (totalElem) totalElem.textContent = formatPrice(0);
    if (freeShipFill) freeShipFill.style.width = "0%";
    if (discountRow) discountRow.style.display = "none";
    if (stickyBarItems) stickyBarItems.textContent = "0 items";
    if (stickyBarTotal) stickyBarTotal.textContent = formatPrice(0);
    return;
  }

  if (itemsContainer) {
    itemsContainer.innerHTML = cart.map((item, idx) => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-variant">${item.variantName}${item.isSubscription ? ' · Monthly (-15%)' : ''}</span>
          <span class="cart-item-price mono-num">${formatPrice(item.price)}</span>
          <div class="cart-item-actions">
            <div class="qty-stepper-sm">
              <button type="button" onclick="updateCartItemQty(${idx}, -1)" aria-label="Decrease quantity">&minus;</button>
              <span class="mono-num">${item.quantity}</span>
              <button type="button" onclick="updateCartItemQty(${idx}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="cart-item-remove-btn" onclick="removeCartItem(${idx})">Remove</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
  const threshold = curr.threshold;
  const convertedSubtotal = subtotal * curr.rate;

  const progressPercent = Math.min(100, (convertedSubtotal / threshold) * 100);
  if (freeShipFill) freeShipFill.style.width = `${progressPercent}%`;

  if (convertedSubtotal >= threshold) {
    if (freeShipText) {
      freeShipText.innerHTML = `<strong>Unlocked</strong> &middot; You qualify for <strong>Complimentary Priority Shipping</strong>.`;
    }
  } else {
    const diff = threshold - convertedSubtotal;
    if (freeShipText) {
      freeShipText.innerHTML = `Add <strong>${curr.symbol}${diff.toFixed(2)}</strong> more to unlock <strong>Complimentary Shipping</strong>.`;
    }
  }

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountRate) {
      discountAmount = subtotal * appliedPromo.discountRate;
    }
    if (discountRow) {
      discountRow.style.display = "flex";
      discountLabel.textContent = appliedPromo.code;
      discountVal.textContent = `-${formatPrice(discountAmount)}`;
    }
  } else if (discountRow) {
    discountRow.style.display = "none";
  }

  const finalTotal = Math.max(0, subtotal - discountAmount);
  if (subtotalElem) subtotalElem.textContent = formatPrice(subtotal);
  if (totalElem) totalElem.textContent = formatPrice(finalTotal);
  if (stickyBarItems) stickyBarItems.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;
  if (stickyBarTotal) stickyBarTotal.textContent = formatPrice(finalTotal);
}

function bumpCartIcon() {
  const counter = document.getElementById("cart-counter");
  if (counter) {
    counter.classList.add("bump");
    setTimeout(() => counter.classList.remove("bump"), 250);
  }
}

// =============================================================================
// Cart Drawer Controls
// =============================================================================
function openCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (overlay) {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    const closeBtn = document.getElementById("cart-close-btn");
    if (closeBtn) closeBtn.focus();
  }
}

function closeCartDrawer() {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (overlay && overlay.classList.contains("open")) {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    const trigger = document.getElementById("cart-trigger");
    if (trigger) trigger.focus();
  }
}

// =============================================================================
// Promo Codes
// =============================================================================
function applyPromoCode() {
  const input = document.getElementById("promo-code-input");
  const msg = document.getElementById("promo-message");
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();

  if (code === "TRUEBARK15") {
    appliedPromo = { code: "TRUEBARK15", discountRate: 0.15, freeShip: false };
    msg.className = "promo-message success";
    msg.textContent = "15% off applied to your harvest order.";
  } else if (code === "FREESHIP") {
    appliedPromo = { code: "FREESHIP", discountRate: 0.0, freeShip: true };
    msg.className = "promo-message success";
    msg.textContent = "Complimentary shipping unlocked.";
  } else {
    msg.className = "promo-message error";
    msg.textContent = "Unrecognized code. Try TRUEBARK15.";
    return;
  }

  updateCartUI();
  showToast(`Code ${code} applied`);
}

// =============================================================================
// Express Checkout Simulation
// =============================================================================
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Add items to your bag before checking out.");
    return;
  }
  closeCartDrawer();

  const dialog = document.getElementById("checkout-dialog");
  renderCheckoutSummary();
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  trackTrueBarkEvent("InitiateCheckout", {
    itemCount: cart.reduce((acc, item) => acc + item.quantity, 0),
    value: cartSubtotal,
    items: cart.map((item) => ({
      item_id: item.productId,
      item_name: item.name,
      item_variant: item.variantId,
      quantity: item.quantity,
      price: item.price
    }))
  });

  dialog.showModal();
}

function closeCheckoutModal() {
  const dialog = document.getElementById("checkout-dialog");
  if (dialog) dialog.close();
}

function updateShippingMethod(speed) {
  selectedShippingSpeed = speed;
  const stdCard = document.getElementById("ship-opt-standard");
  const expCard = document.getElementById("ship-opt-express");
  if (stdCard) stdCard.classList.toggle("selected", speed === "standard");
  if (expCard) expCard.classList.toggle("selected", speed === "express");
  renderCheckoutSummary();
}

function selectPaymentMethod(radioInput) {
  document.querySelectorAll(".payment-pill").forEach((pill) => pill.classList.remove("active"));
  if (radioInput && radioInput.closest(".payment-pill")) {
    radioInput.closest(".payment-pill").classList.add("active");
  }
  const cardBox = document.getElementById("card-fields-box");
  if (cardBox && radioInput) {
    cardBox.style.display = radioInput.value === "card" ? "block" : "none";
  }
}

function renderCheckoutSummary() {
  const itemsList = document.getElementById("checkout-items-list");
  const subtotalElem = document.getElementById("checkout-subtotal-val");
  const discountRow = document.getElementById("checkout-discount-row");
  const discountElem = document.getElementById("checkout-discount-val");
  const shippingElem = document.getElementById("checkout-shipping-val");
  const taxElem = document.getElementById("checkout-tax-val");
  const finalTotalElem = document.getElementById("checkout-final-total");
  const submitBtnTotal = document.getElementById("checkout-submit-total");

  if (!itemsList) return;

  itemsList.innerHTML = cart.map((item) => `
    <div class="checkout-item-preview">
      <img src="${item.image}" alt="${item.name}">
      <div class="c-title">
        ${item.name}
        <small class="checkout-item-sub">${item.variantName} &times; ${item.quantity}</small>
      </div>
      <strong class="mono-num">${formatPrice(item.price * item.quantity)}</strong>
    </div>
  `).join("");

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  let discountAmount = 0;
  if (appliedPromo && appliedPromo.discountRate) {
    discountAmount = subtotal * appliedPromo.discountRate;
    discountRow.style.display = "flex";
    discountElem.textContent = `-${formatPrice(discountAmount)}`;
  } else {
    discountRow.style.display = "none";
  }

  const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
  const isFreeThreshold = subtotal * curr.rate >= curr.threshold;
  const isPromoFree = appliedPromo && appliedPromo.freeShip;

  let shippingCostUSD = 0;
  if (selectedShippingSpeed === "express") {
    shippingCostUSD = 14.0;
  } else {
    shippingCostUSD = isFreeThreshold || isPromoFree ? 0.0 : 5.0;
  }

  const taxableBase = Math.max(0, subtotal - discountAmount);
  const taxUSD = taxableBase * 0.05;
  const finalUSD = taxableBase + shippingCostUSD + taxUSD;

  subtotalElem.textContent = formatPrice(subtotal);
  shippingElem.textContent = shippingCostUSD === 0 ? "FREE" : formatPrice(shippingCostUSD);
  taxElem.textContent = formatPrice(taxUSD);
  finalTotalElem.textContent = formatPrice(finalUSD);
  submitBtnTotal.textContent = formatPrice(finalUSD);
}

function fillDemoCheckout() {
  document.getElementById("checkout-email").value = "elena.sommer@roastery.example";
  document.getElementById("checkout-fname").value = "Elena";
  document.getElementById("checkout-lname").value = "Sommer";
  document.getElementById("checkout-address").value = "Evergreen Way, Pearl District";
  document.getElementById("checkout-city").value = "Portland";
  document.getElementById("checkout-state").value = "OR";
  document.getElementById("checkout-zip").value = "97201";
  showToast("Demo address populated");
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById("submit-order-btn");
  btn.disabled = true;
  btn.innerHTML = `<span>Processing Order...</span>`;

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = `Complete Order &middot; <span id="checkout-submit-total" class="mono-num">$0.00</span>`;

    const orderId = `#TB-${Math.floor(10000 + Math.random() * 90000)}`;
    const email = document.getElementById("checkout-email").value;
    const name = `${document.getElementById("checkout-fname").value} ${document.getElementById("checkout-lname").value}`;
    const address = `${document.getElementById("checkout-address").value}, ${document.getElementById("checkout-city").value}, ${document.getElementById("checkout-state").value}`;
    const finalTotalText = document.getElementById("checkout-final-total").textContent;

    const delivDate = new Date();
    delivDate.setDate(delivDate.getDate() + (selectedShippingSpeed === "express" ? 2 : 4));
    const delivStr = delivDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    document.getElementById("receipt-order-id").textContent = orderId;
    document.getElementById("receipt-delivery-date").textContent = delivStr;
    document.getElementById("receipt-email").textContent = email;
    document.getElementById("receipt-total-paid").textContent = finalTotalText;
    document.getElementById("receipt-shipping-dest").textContent = `${name}, ${address}`;

    const receiptList = document.getElementById("receipt-items-list");
    receiptList.innerHTML = cart.map((item) => `
      <div class="receipt-item-line">
        <span>${item.quantity}x ${item.name} (${item.variantName})</span>
        <strong class="mono-num">${formatPrice(item.price * item.quantity)}</strong>
      </div>
    `).join("");

    const purchasedItems = cart.map((item) => ({
      item_id: item.productId,
      item_name: item.name,
      item_variant: item.variantId,
      quantity: item.quantity,
      price: item.price
    }));
    const purchasedSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const purchasedDiscount = appliedPromo && appliedPromo.discountRate ? purchasedSubtotal * appliedPromo.discountRate : 0;
    const purchasedValue = Math.max(0, purchasedSubtotal - purchasedDiscount);

    trackTrueBarkEvent("Purchase", {
      orderId,
      value: purchasedValue,
      items: purchasedItems
    });

    cart = [];
    appliedPromo = null;
    saveCartToStorage();
    updateCartUI();

    closeCheckoutModal();
    document.getElementById("confirmation-dialog").showModal();
    showToast("Harvest order reserved");
  }, 900);
}

function closeConfirmationAndShop() {
  const confDialog = document.getElementById("confirmation-dialog");
  if (confDialog) confDialog.close();
  window.location.hash = "#quick-order-section";
}

function handleNewsletter(e) {
  e.preventDefault();
  const emailInput = document.getElementById("newsletter-email");
  const email = emailInput.value.trim();
  if (!email) return;

  appliedPromo = { code: "TRUEBARK15", discountRate: 0.15, freeShip: false };
  updateCartUI();
  emailInput.value = "";
  trackTrueBarkEvent("Lead", {
    source: "newsletter_15off",
    promoCode: "TRUEBARK15"
  });
  showToast("TRUEBARK15 (15% off) applied to your bag");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-gold-check" aria-hidden="true">${SVG_ICONS.check}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("leaving");
    setTimeout(() => toast.remove(), 360);
  }, 3200);
}

// =============================================================================
// Global Event Listeners
// =============================================================================
function setupEventListeners() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const active = nav.classList.toggle("mobile-active");
      toggle.setAttribute("aria-expanded", String(active));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (nav.classList.contains("mobile-active")) {
          nav.classList.remove("mobile-active");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  const cartTrigger = document.getElementById("cart-trigger");
  const cartClose = document.getElementById("cart-close-btn");
  const cartOverlay = document.getElementById("cart-drawer-overlay");

  if (cartTrigger) cartTrigger.addEventListener("click", openCartDrawer);
  if (cartClose) cartClose.addEventListener("click", closeCartDrawer);
  if (cartOverlay) {
    cartOverlay.addEventListener("click", (e) => {
      if (e.target === cartOverlay) closeCartDrawer();
    });
  }

  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeFilter = tab.dataset.filter;
      renderProductGrid();
    });
  });

  const searchTrigger = document.getElementById("search-trigger");
  const searchOverlay = document.getElementById("search-overlay");
  const searchClose = document.getElementById("search-close-btn");
  const searchInput = document.getElementById("store-search-input");

  if (searchTrigger && searchOverlay) {
    searchTrigger.addEventListener("click", () => {
      const willOpen = searchOverlay.hidden;
      searchOverlay.hidden = !willOpen;
      searchTrigger.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && searchInput) searchInput.focus();
    });
  }
  if (searchClose && searchOverlay) {
    searchClose.addEventListener("click", () => {
      searchOverlay.hidden = true;
      if (searchTrigger) {
        searchTrigger.setAttribute("aria-expanded", "false");
        searchTrigger.focus();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (cartOverlay && cartOverlay.classList.contains("open")) {
      closeCartDrawer();
      return;
    }
    if (searchOverlay && !searchOverlay.hidden) {
      searchOverlay.hidden = true;
      if (searchTrigger) {
        searchTrigger.setAttribute("aria-expanded", "false");
        searchTrigger.focus();
      }
      return;
    }
    if (nav && nav.classList.contains("mobile-active")) {
      nav.classList.remove("mobile-active");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        renderProductGrid();
        return;
      }
      const grid = document.getElementById("product-grid");
      const matched = PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query) ||
        (p.fullTitle && p.fullTitle.toLowerCase().includes(query)) ||
        p.description.toLowerCase().includes(query) ||
        p.shortSpec.toLowerCase().includes(query)
      );
      if (matched.length === 0) {
        grid.innerHTML = `<div class="empty-search-msg">No harvests matching &ldquo;${query}&rdquo;. Try &ldquo;Gold Tin&rdquo;, &ldquo;Pouch&rdquo;, &ldquo;Quills&rdquo;, or &ldquo;Sticks&rdquo;.</div>`;
      } else {
        grid.innerHTML = matched.map(buildProductCardHTML).join("");
      }
    });
  }
}
