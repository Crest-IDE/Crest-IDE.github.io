/* Crest shared navigation — vanilla JS, Lucide icons, mobile drawer.
   One <script> tag needed; CSS auto-injected from the same CDN.

   Usage:
     <script src="https://cdn.jsdelivr.net/gh/Crest-IDE/crest-ide.github.io@main/shared/nav.js"></script>
     <script>
       window.CrestNavConfig = {
         brand: 'Crest IDE',
         tag: 'Registry',
         links: [
           { label: 'Home', href: '/' },
           { label: 'Download', href: '/download/' },
         ],
         github: 'https://github.com/Crest-IDE',
         active: '/',            // href of current page (highlights it)
         mount: '#site-nav',     // optional; defaults to prepend to <body>
       };
     </script>
   Or call CrestNav.mount({...}) manually. Auto-mounts on DOMContentLoaded
   when window.CrestNavConfig is set.
*/
(function (global) {
  'use strict';

  var LUCIDE_CDN = 'https://unpkg.com/lucide@latest/dist/umd/lucide.min.js';
  var NAV_CSS = 'https://cdn.jsdelivr.net/gh/Crest-IDE/crest-ide.github.io@main/shared/nav.css';

  var DEFAULTS = {
    brand: 'Crest IDE',
    tag: '',
    links: [],
    github: 'https://github.com/Crest-IDE',
    active: '',
    mount: '',
    menuLabel: 'Open navigation menu',
    closeLabel: 'Close navigation menu',
  };

  function ensureCss() {
    if (document.querySelector('link[data-crest-nav-css]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = NAV_CSS;
    link.setAttribute('data-crest-nav-css', '1');
    document.head.appendChild(link);
  }

  function ensureLucide(cb) {
    if (global.lucide && typeof global.lucide.createIcons === 'function') { cb(); return; }
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (global.lucide && typeof global.lucide.createIcons === 'function') { clearInterval(t); cb(); }
      else if (tries > 100) { clearInterval(t); cb(); } // ~5s: give up, icons stay as fallback
    }, 50);
    if (!document.querySelector('script[data-crest-lucide]')) {
      var s = document.createElement('script');
      s.src = LUCIDE_CDN; s.async = true; s.setAttribute('data-crest-lucide', '1');
      s.onerror = function () { clearInterval(t); cb(); };
      document.head.appendChild(s);
    }
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]; }); }
  function icon(name) { return '<i data-lucide="' + name + '" aria-hidden="true"></i>'; }

  function linkHtml(l, active) {
    var cls = active && l.href === active ? ' active' : '';
    var target = l.external ? ' target="_blank" rel="noreferrer"' : '';
    return '<a href="' + esc(l.href) + '" class="' + cls.trim() + '"' + target + '>' + esc(l.label) + '</a>';
  }

  function render(cfg) {
    var tag = cfg.tag ? '<span class="cn-tag"><span class="dot"></span>' + esc(cfg.tag) + '</span>' : '';
    var links = cfg.links.map(function (l) { return linkHtml(l, cfg.active); }).join('');
    var brand = esc(cfg.brand) + '<em>.</em>';
    var gh = '<a class="cn-gh" href="' + esc(cfg.github) + '" target="_blank" rel="noreferrer">' + icon('github') + '<span>GitHub</span></a>';

    return [
      '<header class="cn-nav" role="banner">',
        '<div class="cn-nav-inner">',
          '<a class="cn-brand" href="/">' + brand + '</a>',
          tag,
          '<span class="cn-spacer"></span>',
          '<nav class="cn-links" aria-label="Primary">' + links + '</nav>',
          gh,
          '<button class="cn-menu-btn" type="button" aria-label="' + esc(cfg.menuLabel) + '" aria-expanded="false" aria-controls="cn-drawer">' + icon('menu') + '</button>',
        '</div>',
      '</header>',
      '<div class="cn-drawer" id="cn-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">',
        '<div class="cn-drawer-overlay" data-cn-close></div>',
        '<div class="cn-drawer-panel">',
          '<div class="cn-drawer-head">',
            '<a class="cn-brand" href="/">' + brand + '</a>',
            '<button class="cn-drawer-close" type="button" aria-label="' + esc(cfg.closeLabel) + '" data-cn-close>' + icon('x') + '</button>',
          '</div>',
          '<nav class="cn-drawer-links" aria-label="Mobile">' + links + '</nav>',
          '<div class="cn-drawer-footer">' + gh + '</div>',
        '</div>',
      '</div>',
    ].join('');
  }

  function wire(root) {
    var drawer = root.querySelector('#cn-drawer');
    if (!drawer) return;
    var menuBtn = root.querySelector('.cn-menu-btn');
    function open() { drawer.classList.add('open'); if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
    function close() { drawer.classList.remove('open'); if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
    if (menuBtn) menuBtn.addEventListener('click', open);
    root.querySelectorAll('[data-cn-close]').forEach(function (el) { el.addEventListener('click', close); });
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) close(); });
  }

  function mount(opts) {
    var cfg = Object.assign({}, DEFAULTS, opts || {});
    ensureCss();
    var html = render(cfg);
    var host = document.createElement('div');
    host.innerHTML = html;
    var header = host.querySelector('.cn-nav');
    var drawer = host.querySelector('#cn-drawer');
    if (cfg.mount) {
      var target = document.querySelector(cfg.mount);
      if (target) target.insertAdjacentHTML('beforebegin', html);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
      document.body.appendChild(drawer);
    }
    wire(document.body);
    ensureLucide(function () {
      if (global.lucide && typeof global.lucide.createIcons === 'function') {
        try { global.lucide.createIcons({ attrs: { 'stroke-width': 2 } }); } catch (e) { /* noop */ }
      }
    });
    return header;
  }

  global.CrestNav = { mount: mount };

  function autoMount() {
    if (global.CrestNavConfig) mount(global.CrestNavConfig);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount);
  else autoMount();
})(typeof window !== 'undefined' ? window : globalThis);
