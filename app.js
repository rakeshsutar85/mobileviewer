/* ====================================================================
   ResponsiveLab v2 – JavaScript
   80+ devices across 8 categories with modern UI
   ==================================================================== */

'use strict';

/* ── Device database ─────────────────────────────────────────────── */
const DB = [
  /* ── Mobile ── */
  // Apple iPhone
  { cat:'mobile', name:'iPhone 16 Pro Max',      w:440,  h:956,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'iPhone 16 Pro',           w:402,  h:874,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'iPhone 16',               w:393,  h:852,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'iPhone 16 Plus',          w:430,  h:932,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'iPhone 15 Pro Max',       w:430,  h:932,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 15 Pro',           w:393,  h:852,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 15',               w:390,  h:844,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 14 Pro',           w:393,  h:852,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 14',               w:390,  h:844,  frame:'phone'             },
  { cat:'mobile', name:'iPhone SE (3rd Gen)',      w:375,  h:667,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 13 mini',           w:360,  h:780,  frame:'phone'             },
  { cat:'mobile', name:'iPhone 12',               w:390,  h:844,  frame:'phone'             },

  // Samsung Galaxy S
  { cat:'mobile', name:'Galaxy S25 Ultra',        w:440,  h:956,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Galaxy S25+',             w:412,  h:915,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Galaxy S25',              w:360,  h:780,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Galaxy S24 Ultra',        w:440,  h:956,  frame:'phone', tag:'pop'  },
  { cat:'mobile', name:'Galaxy S24+',             w:412,  h:915,  frame:'phone'             },
  { cat:'mobile', name:'Galaxy S24',              w:360,  h:780,  frame:'phone'             },
  { cat:'mobile', name:'Galaxy S23 Ultra',        w:412,  h:915,  frame:'phone'             },
  { cat:'mobile', name:'Galaxy A55',              w:412,  h:915,  frame:'phone'             },
  { cat:'mobile', name:'Galaxy A35',              w:360,  h:800,  frame:'phone'             },

  // Google Pixel
  { cat:'mobile', name:'Pixel 9 Pro XL',          w:412,  h:915,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Pixel 9 Pro',             w:412,  h:892,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Pixel 9',                 w:393,  h:852,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Pixel 8 Pro',             w:412,  h:892,  frame:'phone'             },
  { cat:'mobile', name:'Pixel 8',                 w:393,  h:852,  frame:'phone'             },
  { cat:'mobile', name:'Pixel 7a',                w:360,  h:800,  frame:'phone'             },

  // Others
  { cat:'mobile', name:'OnePlus 13',              w:412,  h:919,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'OnePlus 12',              w:412,  h:919,  frame:'phone'             },
  { cat:'mobile', name:'Xiaomi 14 Ultra',         w:412,  h:915,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Xiaomi 14',               w:393,  h:852,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'OPPO Find X8 Pro',        w:412,  h:919,  frame:'phone', tag:'new'  },
  { cat:'mobile', name:'Moto G Power 5G',         w:360,  h:800,  frame:'phone'             },
  { cat:'mobile', name:'Nothing Phone 2',         w:393,  h:852,  frame:'phone'             },

  /* ── Tablet ── */
  // Apple iPad
  { cat:'tablet', name:'iPad Pro 13" (M4)',       w:1032, h:1376, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'iPad Pro 11" (M4)',       w:834,  h:1194, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'iPad Air 13" (M2)',       w:1024, h:1366, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'iPad Air 11" (M2)',       w:820,  h:1180, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'iPad (10th Gen)',          w:820,  h:1180, frame:'tablet'            },
  { cat:'tablet', name:'iPad mini (6th Gen)',      w:744,  h:1133, frame:'tablet'            },
  { cat:'tablet', name:'iPad Pro 12.9" (M2)',     w:1024, h:1366, frame:'tablet'            },

  // Samsung Tab
  { cat:'tablet', name:'Galaxy Tab S10 Ultra',    w:1848, h:2960, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'Galaxy Tab S10+',         w:1752, h:2800, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'Galaxy Tab S10',          w:1600, h:2560, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'Galaxy Tab S9 Ultra',     w:1848, h:2960, frame:'tablet'            },
  { cat:'tablet', name:'Galaxy Tab S9 FE',        w:1080, h:2340, frame:'tablet'            },
  { cat:'tablet', name:'Galaxy Tab A9+',          w:1080, h:1920, frame:'tablet'            },

  // Microsoft Surface
  { cat:'tablet', name:'Surface Pro 10',          w:1920, h:1280, frame:'tablet', tag:'new' },
  { cat:'tablet', name:'Surface Pro 9',           w:1440, h:960,  frame:'tablet'            },
  { cat:'tablet', name:'Surface Pro 8',           w:2880, h:1920, frame:'tablet'            },

  // Others
  { cat:'tablet', name:'Lenovo Tab P12 Pro',      w:2560, h:1600, frame:'tablet'            },
  { cat:'tablet', name:'Amazon Fire HD 10',       w:1920, h:1200, frame:'tablet'            },
  { cat:'tablet', name:'Amazon Fire HD 8',        w:1280, h:800,  frame:'tablet'            },

  /* ── Laptop ── */
  // Apple MacBook
  { cat:'laptop', name:'MacBook Air 15" (M3)',    w:2880, h:1864, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'MacBook Air 13" (M3)',    w:2560, h:1664, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'MacBook Pro 16" (M3)',    w:3456, h:2234, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'MacBook Pro 14" (M3)',    w:3024, h:1964, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'MacBook Air 15" (M2)',    w:2880, h:1864, frame:'laptop'            },
  { cat:'laptop', name:'MacBook Pro 13" (M2)',    w:2560, h:1600, frame:'laptop'            },

  // Windows Laptops
  { cat:'laptop', name:'Dell XPS 15 (2024)',      w:1920, h:1200, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'Dell XPS 13',             w:1920, h:1200, frame:'laptop'            },
  { cat:'laptop', name:'HP Spectre x360 14"',     w:1920, h:1280, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'Lenovo ThinkPad X1 Carbon',w:2560,h:1600, frame:'laptop'            },
  { cat:'laptop', name:'ASUS ZenBook 14 OLED',    w:2880, h:1800, frame:'laptop', tag:'new' },
  { cat:'laptop', name:'Razer Blade 15',          w:2560, h:1440, frame:'laptop'            },
  { cat:'laptop', name:'Surface Laptop 5',        w:2256, h:1504, frame:'laptop'            },
  { cat:'laptop', name:'Laptop HD 1366×768',      w:1366, h:768,  frame:'laptop'            },
  { cat:'laptop', name:'Laptop FHD 1920×1080',    w:1920, h:1080, frame:'laptop'            },

  /* ── Desktop ── */
  // Standard resolutions
  { cat:'desktop', name:'Full HD (1920×1080)',    w:1920, h:1080, frame:'monitor', tag:'pop' },
  { cat:'desktop', name:'QHD (2560×1440)',        w:2560, h:1440, frame:'monitor'            },
  { cat:'desktop', name:'4K UHD (3840×2160)',     w:3840, h:2160, frame:'monitor'            },
  { cat:'desktop', name:'5K (5120×2880)',         w:5120, h:2880, frame:'monitor'            },
  { cat:'desktop', name:'Ultrawide 21:9',         w:3440, h:1440, frame:'monitor'            },
  { cat:'desktop', name:'Super Ultrawide 32:9',   w:5120, h:1440, frame:'monitor'            },
  { cat:'desktop', name:'WXGA (1280×800)',         w:1280, h:800,  frame:'monitor'            },
  { cat:'desktop', name:'SXGA (1280×1024)',        w:1280, h:1024, frame:'monitor'            },

  // Apple monitors
  { cat:'desktop', name:'Apple Studio Display',   w:5120, h:2880, frame:'monitor', tag:'pop' },
  { cat:'desktop', name:'Apple Pro Display XDR',  w:6016, h:3384, frame:'monitor'            },
  { cat:'desktop', name:'iMac 24"',               w:4480, h:2520, frame:'monitor'            },
  { cat:'desktop', name:'iMac 27" 5K',            w:5120, h:2880, frame:'monitor'            },

  // Others
  { cat:'desktop', name:'Dell UltraSharp 27" 4K', w:3840, h:2160, frame:'monitor'            },
  { cat:'desktop', name:'LG 27" UHD',             w:3840, h:2160, frame:'monitor'            },

  /* ── TV ── */
  { cat:'tv', name:'4K Smart TV (1920 viewport)', w:1920, h:1080, frame:'tv', tag:'pop'     },
  { cat:'tv', name:'Samsung QLED 8K',             w:7680, h:4320, frame:'tv'                },
  { cat:'tv', name:'LG OLED C4 4K',              w:3840, h:2160, frame:'tv', tag:'new'     },
  { cat:'tv', name:'Amazon Fire TV',              w:1920, h:1080, frame:'tv'                },
  { cat:'tv', name:'Roku TV HD',                  w:1280, h:720,  frame:'tv'                },
  { cat:'tv', name:'Apple TV (1080p)',             w:1920, h:1080, frame:'tv'                },
  { cat:'tv', name:'Chromecast with Google TV',   w:1920, h:1080, frame:'tv'                },

  /* ── Foldable ── */
  { cat:'foldable', name:'Galaxy Z Fold 6 (open)', w:882, h:904,  frame:'foldable', tag:'new' },
  { cat:'foldable', name:'Galaxy Z Fold 6 (closed)',w:968,h:2344, frame:'foldable', tag:'new' },
  { cat:'foldable', name:'Galaxy Z Fold 5 (open)', w:882, h:904,  frame:'foldable'           },
  { cat:'foldable', name:'Galaxy Z Flip 6',         w:402, h:874,  frame:'foldable', tag:'new' },
  { cat:'foldable', name:'Pixel 9 Pro Fold',        w:1080,h:2076, frame:'foldable', tag:'new' },
  { cat:'foldable', name:'OPPO Find N3',            w:1080,h:2520, frame:'foldable', tag:'new' },
  { cat:'foldable', name:'Motorola Razr 50 Ultra',  w:1066,h:2640, frame:'foldable', tag:'new' },
  { cat:'foldable', name:'Huawei Mate X5',          w:2240,h:2240, frame:'foldable'           },

  /* ── Watch ── */
  { cat:'watch', name:'Apple Watch Ultra 2 (49mm)', w:205, h:251, frame:'watch', tag:'pop'  },
  { cat:'watch', name:'Apple Watch Series 10 (46mm)',w:198,h:242, frame:'watch', tag:'new'  },
  { cat:'watch', name:'Apple Watch Series 10 (42mm)',w:176,h:215, frame:'watch', tag:'new'  },
  { cat:'watch', name:'Apple Watch SE (44mm)',       w:184,h:224, frame:'watch'             },
  { cat:'watch', name:'Galaxy Watch 7 (47mm)',       w:450,h:450, frame:'watch', tag:'new'  },
  { cat:'watch', name:'Galaxy Watch 7 (40mm)',       w:396,h:396, frame:'watch', tag:'new'  },
  { cat:'watch', name:'Galaxy Watch Ultra',          w:480,h:480, frame:'watch', tag:'new'  },
  { cat:'watch', name:'Pixel Watch 3 (45mm)',        w:450,h:450, frame:'watch', tag:'new'  },
];

/* ── Category metadata ─────────────────────────────────────────── */
const CATS = {
  mobile:   { label: 'Mobile',    icon: '📱', order: 0 },
  tablet:   { label: 'Tablet',    icon: '📟', order: 1 },
  laptop:   { label: 'Laptop',    icon: '💻', order: 2 },
  desktop:  { label: 'Desktop',   icon: '🖥️', order: 3 },
  tv:       { label: 'Smart TV',  icon: '📺', order: 4 },
  foldable: { label: 'Foldable',  icon: '📲', order: 5 },
  watch:    { label: 'Wearable',  icon: '⌚', order: 6 },
};

/* ── SVG icons ─────────────────────────────────────────────────── */
const ICONS = {
  phone:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="18.5" r=".8" fill="currentColor"/></svg>`,
  tablet:  `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="18.5" r=".8" fill="currentColor"/></svg>`,
  laptop:  `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M1 20h22"/></svg>`,
  monitor: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 21 12 17 16 21"/></svg>`,
  tv:      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 20h20M7 5l5-4 5 4"/></svg>`,
  watch:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="5" width="10" height="14" rx="2"/><path d="M10 5V3h4v2M10 19v2h4v-2"/></svg>`,
  foldable:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="18" rx="3"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
};

/* ── State ─────────────────────────────────────────────────────── */
const S = {
  device:   null,
  rotated:  false,
  zoom:     1,
  view:     'single',   // 'single' | 'compare' | 'trio'
  url:      '',
};

/* ── DOM refs ───────────────────────────────────────────────────── */
const g = id => document.getElementById(id);
const D = {
  urlInput:      g('urlInput'),
  urlField:      g('urlField'),
  urlProtocol:   g('urlProtocol'),
  urlClear:      g('urlClear'),
  urlGo:         g('urlGo'),
  urlHistory:    g('urlHistory'),
  deviceSearch:  g('deviceSearch'),
  searchClear:   g('searchClear'),
  sidebarCats:   g('sidebarCategories'),
  customW:       g('customW'),
  customH:       g('customH'),
  applyCustom:   g('applyCustom'),
  stripIcon:     g('stripIcon'),
  stripName:     g('stripName'),
  stripDims:     g('stripDims'),
  bpChip:        g('bpChip'),
  stripHint:     g('strip-hint'),
  stage:         g('stage'),
  stageInner:    g('stageInner'),
  scene:         g('scene'),
  multiScene:    g('multiScene'),
  welcome:       g('welcome'),
  zoomOut:       g('zoomOut'),
  zoomIn:        g('zoomIn'),
  zoomReset:     g('zoomReset'),
  btnRefresh:    g('btnRefresh'),
  btnRotate:     g('btnRotate'),
  btnTheme:      g('btnTheme'),
  tabSingle:     g('tabSingle'),
  tabCompare:    g('tabCompare'),
  tabTrio:       g('tabTrio'),
  statusInd:     g('statusIndicator'),
  statusMsg:     g('statusMsg'),
  toasts:        g('toasts'),
};

/* ── History ─────────────────────────────────────────────────────── */
const HK = 'rl_hist';
const getHist = () => { try { return JSON.parse(localStorage.getItem(HK) || '[]'); } catch { return []; } };
const addHist = url => {
  let h = getHist().filter(u => u !== url);
  h.unshift(url); h = h.slice(0, 12);
  try { localStorage.setItem(HK, JSON.stringify(h)); } catch {}
};

/* ── Sidebar builder ─────────────────────────────────────────────── */
function buildSidebar() {
  D.sidebarCats.innerHTML = '';

  const catOrder = Object.keys(CATS).sort((a, b) => CATS[a].order - CATS[b].order);

  catOrder.forEach(catKey => {
    const meta    = CATS[catKey];
    const devices = DB.filter(d => d.cat === catKey);
    if (!devices.length) return;

    const group = document.createElement('div');
    group.className = 'cat-group';
    group.dataset.cat = catKey;

    // Toggle header
    const toggle = document.createElement('button');
    toggle.className = 'cat-toggle' + (catKey === 'mobile' || catKey === 'tablet' ? ' open' : '');
    toggle.setAttribute('aria-expanded', catKey === 'mobile' || catKey === 'tablet' ? 'true' : 'false');
    toggle.innerHTML = `
      <span class="cat-icon">${meta.icon}</span>
      <span class="cat-label">${meta.label}</span>
      <span class="cat-count">${devices.length}</span>
      <svg class="cat-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
    `;
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen.toString());
      itemList.classList.toggle('collapsed', !isOpen);
    });

    // Item list
    const itemList = document.createElement('div');
    itemList.className = 'cat-items' + (catKey === 'mobile' || catKey === 'tablet' ? '' : ' collapsed');

    devices.forEach(dev => {
      const item = document.createElement('div');
      item.className = 'dev-item';
      item.dataset.name = dev.name.toLowerCase();
      item.dataset.cat  = dev.cat;

      let tagHtml = '';
      if (dev.tag === 'new') tagHtml = `<span class="dev-tag tag-new">New</span>`;
      if (dev.tag === 'pop') tagHtml = `<span class="dev-tag tag-pop">🔥</span>`;

      item.innerHTML = `
        <div class="dev-thumb">${ICONS[dev.frame] || ICONS.phone}</div>
        <div class="dev-info">
          <div class="dev-name">${dev.name}</div>
          <div class="dev-size">${dev.w} × ${dev.h}</div>
        </div>
        ${tagHtml}
      `;
      item.addEventListener('click', () => selectDevice(dev, item));
      itemList.appendChild(item);
    });

    group.appendChild(toggle);
    group.appendChild(itemList);
    D.sidebarCats.appendChild(group);
  });
}

/* ── Device selection ─────────────────────────────────────────────── */
function selectDevice(dev, el) {
  document.querySelectorAll('.dev-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');

  S.device  = dev;
  S.rotated = false;
  renderDevice(dev.w, dev.h, dev.frame, dev.name, dev.cat);

  // Scroll item into view
  if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ── Render device frame ─────────────────────────────────────────── */
function renderDevice(w, h, frame, name, cat) {
  const rw = S.rotated ? h : w;
  const rh = S.rotated ? w : h;

  // Update strip
  D.stripIcon.textContent = CATS[cat]?.icon || '📱';
  D.stripName.textContent = name;
  D.stripDims.textContent = `${rw} × ${rh}`;
  updateBpChip(rw);

  // Build frame HTML
  D.scene.innerHTML = buildFrameHTML(rw, rh, frame);

  // Inject iframe
  const screen = D.scene.querySelector('.dev-screen');
  if (screen) {
    const iframe = document.createElement('iframe');
    iframe.src   = S.url || 'about:blank';
    iframe.title = name;
    iframe.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups allow-forms');
    iframe.setAttribute('loading', 'lazy');
    iframe.addEventListener('load', () => {
      if (iframe.src && iframe.src !== 'about:blank') setStatus('ready', 'Loaded');
    });
    screen.appendChild(iframe);
  }

  // Auto-fit zoom
  autoFit(rw, rh);
}

function buildFrameHTML(w, h, frame) {
  const screen = `<div class="dev-screen" style="width:${w}px;height:${h}px;"></div>`;

  switch (frame) {
    case 'phone':
      return `<div class="frame-phone">
        <div class="frame-btn-left"></div>
        <div class="frame-btn-right"></div>
        ${screen}
      </div>`;

    case 'tablet':
      return `<div class="frame-tablet">${screen}</div>`;

    case 'laptop':
      return `<div style="display:flex;flex-direction:column;align-items:center;">
        <div class="frame-laptop">${screen}</div>
        <div class="laptop-base" style="width:${w + 24}px;">
          <div class="laptop-notch"></div>
        </div>
        <div class="laptop-foot" style="width:${w + 40}px;"></div>
      </div>`;

    case 'monitor':
      return `<div style="display:flex;flex-direction:column;align-items:center;">
        <div class="frame-monitor">${screen}</div>
        <div class="monitor-stand">
          <div class="stand-neck"></div>
          <div class="stand-base"></div>
        </div>
      </div>`;

    case 'tv':
      return `<div style="display:flex;flex-direction:column;align-items:center;">
        <div class="frame-tv">${screen}</div>
        <div class="tv-stand">
          <div class="stand-neck" style="width:50px;height:24px;background:linear-gradient(to bottom,#131326,#090914);border-left:1px solid rgba(255,255,255,0.06);border-right:1px solid rgba(255,255,255,0.06);"></div>
          <div class="stand-base" style="width:160px;"></div>
        </div>
      </div>`;

    case 'watch':
      return `<div style="display:flex;flex-direction:column;align-items:center;">
        <div class="watch-band-top" style="width:${w * 0.55}px;"></div>
        <div class="frame-watch">${screen}</div>
        <div class="watch-band-bottom" style="width:${w * 0.55}px;"></div>
      </div>`;

    case 'foldable':
      return `<div class="frame-foldable">${screen}</div>`;

    default:
      return `<div class="frame-phone">${screen}</div>`;
  }
}

/* ── Zoom ─────────────────────────────────────────────────────────── */
function setZoom(z) {
  S.zoom = Math.max(0.05, Math.min(4, parseFloat(z.toFixed(3))));
  D.scene.style.transform = `scale(${S.zoom})`;
  D.zoomReset.textContent = Math.round(S.zoom * 100) + '%';
}

function autoFit(w, h) {
  const sw = D.stage.clientWidth  - 80;
  const sh = D.stage.clientHeight - 80;
  setZoom(Math.min(1, sw / w, sh / h));
}

/* ── Breakpoint chip ──────────────────────────────────────────────── */
function updateBpChip(w) {
  let label = '', cls = '';
  if      (w < 576)  { label = 'XS'; cls = 'bp-xs'; }
  else if (w < 768)  { label = 'SM'; cls = 'bp-sm'; }
  else if (w < 992)  { label = 'MD'; cls = 'bp-md'; }
  else if (w < 1200) { label = 'LG'; cls = 'bp-lg'; }
  else               { label = 'XL'; cls = 'bp-xl'; }

  D.bpChip.textContent  = label;
  D.bpChip.className    = `bp-chip show ${cls}`;
}

/* ── Status ───────────────────────────────────────────────────────── */
function setStatus(state, msg) {
  D.statusInd.className = `status-indicator ${state}`;
  D.statusMsg.textContent = msg;
}

/* ── URL loading ──────────────────────────────────────────────────── */
function normalise(raw) {
  raw = raw.trim();
  if (!raw) return '';
  // Localhost: allow http
  if (/^localhost|^127\.|^192\.168\.|^10\./.test(raw) && !/^https?:\/\//.test(raw)) {
    return 'http://' + raw;
  }
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
  return raw;
}

function getProtocol(url) {
  return url.startsWith('http://') ? 'http://' : 'https://';
}

function getDisplayUrl(url) {
  return url.replace(/^https?:\/\//, '');
}

function loadUrl(raw) {
  const url = normalise(raw);
  if (!url) { toast('Please enter a valid URL', 'error'); return; }

  S.url = url;
  D.urlInput.value = getDisplayUrl(url);
  D.urlProtocol.textContent = getProtocol(url);
  D.urlClear.classList.remove('hidden');
  D.welcome.classList.add('hidden');
  setStatus('loading', 'Loading…');
  addHist(url);

  // Update all active iframes
  document.querySelectorAll('.dev-screen iframe').forEach(f => {
    f.src = url;
  });

  // Cross-origin fallback
  setTimeout(() => {
    if (D.statusInd.classList.contains('loading')) {
      setStatus('ready', 'Ready (cross-origin restrictions may apply)');
    }
  }, 5000);
}

/* ── URL history dropdown ────────────────────────────────────────── */
function renderHistory(q = '') {
  const items = getHist().filter(u => !q || u.includes(q)).slice(0, 8);
  if (!items.length) { closeHistory(); return; }

  D.urlHistory.innerHTML = items.map(u => `
    <div class="history-item" data-url="${u}">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      ${u}
    </div>
  `).join('');
  D.urlHistory.classList.add('open');
}
function closeHistory() { D.urlHistory.classList.remove('open'); }

/* ── Multi-view ──────────────────────────────────────────────────── */
const COMPARE_DEVICES = {
  compare: [
    { cat:'mobile',  name:'iPhone 15',    w:390,  h:844,  frame:'phone'  },
    { cat:'desktop', name:'Full HD',      w:1920, h:1080, frame:'monitor' },
  ],
  trio: [
    { cat:'mobile',  name:'iPhone 15',    w:390,  h:844,  frame:'phone'   },
    { cat:'tablet',  name:'iPad Air',     w:820,  h:1180, frame:'tablet'  },
    { cat:'desktop', name:'Full HD',      w:1920, h:1080, frame:'monitor' },
  ],
};

function buildMultiView(type) {
  D.multiScene.innerHTML = '';
  const devList = COMPARE_DEVICES[type] || [];
  const maxH = 500;

  devList.forEach(dev => {
    const scale = Math.min(maxH / dev.h, 0.45, 400 / dev.w);
    const sw = Math.round(dev.w * scale);
    const sh = Math.round(dev.h * scale);

    const card = document.createElement('div');
    card.className = 'multi-card';

    const label = document.createElement('div');
    label.className = 'multi-label';
    label.innerHTML = `${CATS[dev.cat]?.icon} ${dev.name} <span class="multi-label-dims">${dev.w}×${dev.h}</span>`;

    const outer = document.createElement('div');
    outer.style.cssText = `width:${sw}px;height:${sh}px;overflow:visible;position:relative;`;

    const inner = document.createElement('div');
    inner.style.cssText = `transform:scale(${scale});transform-origin:top left;width:${dev.w}px;height:${dev.h}px;`;

    inner.innerHTML = buildFrameHTML(dev.w, dev.h, dev.frame);
    const screen = inner.querySelector('.dev-screen');
    if (screen && S.url) {
      const f = document.createElement('iframe');
      f.src = S.url; f.title = dev.name;
      f.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups allow-forms');
      screen.appendChild(f);
    }

    outer.appendChild(inner);
    card.appendChild(label);
    card.appendChild(outer);
    D.multiScene.appendChild(card);
  });
}

function setView(mode) {
  S.view = mode;
  [D.tabSingle, D.tabCompare, D.tabTrio].forEach(t => t.classList.remove('active'));

  if (mode === 'single') {
    D.tabSingle.classList.add('active');
    D.scene.classList.remove('hidden');
    D.multiScene.classList.add('hidden');
  } else {
    (mode === 'compare' ? D.tabCompare : D.tabTrio).classList.add('active');
    D.scene.classList.add('hidden');
    D.multiScene.classList.remove('hidden');
    buildMultiView(mode);
  }
}

/* ── Search ───────────────────────────────────────────────────────── */
function filterDevices(q) {
  const query = q.toLowerCase().trim();

  document.querySelectorAll('.dev-item').forEach(item => {
    const match = !query || item.dataset.name.includes(query);
    item.classList.toggle('hidden', !match);
  });

  // Auto-expand categories that have matches
  document.querySelectorAll('.cat-group').forEach(group => {
    const visible = [...group.querySelectorAll('.dev-item')].filter(i => !i.classList.contains('hidden'));
    const toggle  = group.querySelector('.cat-toggle');
    const list    = group.querySelector('.cat-items');

    if (query && visible.length > 0) {
      toggle.classList.add('open');
      list.classList.remove('collapsed');
    }
  });
}

/* ── Toasts ───────────────────────────────────────────────────────── */
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<div class="toast-pip"></div><span>${msg}</span>`;
  D.toasts.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

/* ── Theme ───────────────────────────────────────────────────────── */
let dark = true;
function toggleTheme() {
  dark = !dark;
  document.body.classList.toggle('light', !dark);
  D.btnTheme.querySelector('.icon-dark').classList.toggle('hidden', !dark);
  D.btnTheme.querySelector('.icon-light').classList.toggle('hidden', dark);
}

/* ── Event binding ───────────────────────────────────────────────── */
function bindEvents() {
  /* URL input */
  D.urlInput.addEventListener('input', () => {
    const v = D.urlInput.value;
    D.urlClear.classList.toggle('hidden', !v);
    if (v) renderHistory(v); else closeHistory();
  });
  D.urlInput.addEventListener('focus', () => { if (D.urlInput.value) renderHistory(D.urlInput.value); });
  D.urlInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { loadUrl(D.urlInput.value); closeHistory(); }
    if (e.key === 'Escape') closeHistory();
  });
  D.urlClear.addEventListener('click', () => {
    D.urlInput.value = ''; D.urlClear.classList.add('hidden');
    D.urlProtocol.textContent = 'https://';
    closeHistory();
    D.urlInput.focus();
  });
  D.urlGo.addEventListener('click', () => { loadUrl(D.urlInput.value); closeHistory(); });

  D.urlHistory.addEventListener('click', e => {
    const item = e.target.closest('.history-item');
    if (!item) return;
    const url = item.dataset.url;
    D.urlInput.value = getDisplayUrl(url);
    D.urlProtocol.textContent = getProtocol(url);
    loadUrl(url); closeHistory();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#urlField') && !e.target.closest('#urlHistory')) closeHistory();
  });

  /* Quick-set buttons */
  document.querySelectorAll('.qs-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const u = btn.dataset.url;
      D.urlInput.value = getDisplayUrl(u);
      D.urlProtocol.textContent = getProtocol(u);
      loadUrl(u);
    });
  });

  /* Zoom */
  D.zoomIn.addEventListener('click',  () => setZoom(S.zoom + 0.1));
  D.zoomOut.addEventListener('click', () => setZoom(S.zoom - 0.1));
  D.zoomReset.addEventListener('click', () => {
    if (S.device) {
      const rw = S.rotated ? S.device.h : S.device.w;
      const rh = S.rotated ? S.device.w : S.device.h;
      autoFit(rw, rh);
    } else { setZoom(1); }
  });
  D.stage.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setZoom(S.zoom + (e.deltaY < 0 ? 0.08 : -0.08));
    }
  }, { passive: false });

  /* Rotate */
  D.btnRotate.addEventListener('click', () => {
    if (!S.device) { toast('Select a device first', 'warn'); return; }
    S.rotated = !S.rotated;
    const { w, h, frame, name, cat } = S.device;
    renderDevice(w, h, frame, name, cat);
    toast(S.rotated ? 'Landscape mode' : 'Portrait mode', 'info');
  });

  /* Refresh */
  D.btnRefresh.addEventListener('click', () => {
    if (!S.url) { toast('No URL loaded yet', 'warn'); return; }
    document.querySelectorAll('.dev-screen iframe').forEach(f => {
      f.src = S.url;
    });
    setStatus('loading', 'Refreshing…');
    toast('Reloading preview…', 'info');
  });

  /* View tabs */
  D.tabSingle.addEventListener('click',  () => setView('single'));
  D.tabCompare.addEventListener('click', () => setView('compare'));
  D.tabTrio.addEventListener('click',    () => setView('trio'));

  /* Theme */
  D.btnTheme.addEventListener('click', toggleTheme);

  /* Custom size */
  D.applyCustom.addEventListener('click', () => {
    const w = parseInt(D.customW.value) || 1280;
    const h = parseInt(D.customH.value) || 800;
    if (w < 100 || h < 100) { toast('Minimum 100×100', 'error'); return; }

    let cat = 'desktop', frame = 'monitor';
    if (w <= 480)  { cat = 'mobile';  frame = 'phone'; }
    else if (w <= 1200) { cat = 'tablet'; frame = 'tablet'; }

    const dev = { name: `Custom ${w}×${h}`, w, h, frame, cat };
    S.device  = dev; S.rotated = false;
    document.querySelectorAll('.dev-item').forEach(i => i.classList.remove('active'));
    renderDevice(w, h, frame, dev.name, cat);
    toast(`Custom size: ${w}×${h}`, 'success');
  });
  [D.customW, D.customH].forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') D.applyCustom.click(); }));

  /* Search */
  D.deviceSearch.addEventListener('input', () => {
    const q = D.deviceSearch.value;
    D.searchClear.classList.toggle('hidden', !q);
    filterDevices(q);
  });
  D.searchClear.addEventListener('click', () => {
    D.deviceSearch.value = '';
    D.searchClear.classList.add('hidden');
    filterDevices('');
  });

  /* Keyboard shortcuts */
  document.addEventListener('keydown', e => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key === 'Enter') { e.preventDefault(); loadUrl(D.urlInput.value); }
    if (mod && e.key === 'r')     { e.preventDefault(); D.btnRefresh.click(); }
    if (mod && e.key === 'ArrowUp') { e.preventDefault(); D.btnRotate.click(); }
    if (mod && e.key === '=')     { e.preventDefault(); setZoom(S.zoom + 0.1); }
    if (mod && e.key === '-')     { e.preventDefault(); setZoom(S.zoom - 0.1); }
    if (mod && e.key === '0')     { e.preventDefault(); D.zoomReset.click(); }
    if (e.key === 'Escape')       { closeHistory(); }

    // Focus URL bar with /
    if (e.key === '/' && document.activeElement !== D.urlInput && document.activeElement !== D.deviceSearch) {
      e.preventDefault(); D.urlInput.focus(); D.urlInput.select();
    }
  });
}

/* ── Default device ──────────────────────────────────────────────── */
function selectDefault() {
  const dev  = DB[0]; // iPhone 16 Pro Max
  const item = D.sidebarCats.querySelector('.dev-item');
  selectDevice(dev, item);
}

/* ── Init ─────────────────────────────────────────────────────────── */
function init() {
  buildSidebar();
  bindEvents();
  selectDefault();
  setStatus('idle', 'Ready — press / to focus search');

  // Animate entrance
  document.querySelectorAll('.dev-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-8px)';
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        el.style.opacity = '';
        el.style.transform = '';
      }, i * 15 + 50);
    });
  });

  console.log(
    '%c ResponsiveLab v2 %c 80+ devices loaded ',
    'background:#8a5cf6;color:#fff;font-weight:700;padding:2px 8px;border-radius:4px 0 0 4px',
    'background:#0f0f24;color:#8a5cf6;font-weight:600;padding:2px 8px;border-radius:0 4px 4px 0'
  );
}

document.addEventListener('DOMContentLoaded', init);
