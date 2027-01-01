/* Crest shared navigation - v1.0.0
   Canonical source: Crest-IDE/Crest-IDE.github.io/shared/nav.js
   Vendored snapshots: Extensions-Registry site/assets/nav.js,
   Registry-Staging CLI_PAGE inline script (must stay after the
   login script, and this file must never contain the substrings
   for raw markup injection, backticks, template placeholders, or
   a closing script tag - it is embedded in a worker template).
   Mechanics mirror VitePress 2.0.0-alpha.21 VPNavBarHamburger /
   VPNavScreen / VPFlyout, plus: outside-click (screen backdrop)
   close. Rendered with createElement/textContent only.
   Usage: include nav.css via a stylesheet link, load nav.js,
   then set window.CrestNavConfig before DOMContentLoaded:
       window.CrestNavConfig = {
         brand: 'Crest IDE', tag: 'Registry',
         homeHref: 'https://crest-ide.github.io/',
         links: [
           { label: 'Home', href: 'https://crest-ide.github.io/' },
           { label: 'Extensions', href: 'https://crest-ide.github.io/Extensions-Registry/' },
           { label: 'Developers', children: [
             { label: 'Cext CLI', href: 'https://cpm-registry-api-staging.saishnotfound.workers.dev/cli' },
           ]},
         ],
         github: 'https://github.com/Crest-IDE',
         cta: { label: 'Get APK', href: 'https://crest-ide.github.io/download/' },
         active: 'https://crest-ide.github.io/Extensions-Registry/'
       };
   If static .cn-nav/.cn-screen markup already exists in the page,
   mount() only wires it (no-JS fallback stays intact). */
(function (global) {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';
  var VERSION = '1.0.0';
  var uid = 0;

  var ICONS = {
    github: [
      'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5.28-1.15.28-2.35 0-3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4',
      'M9 18c-4.51 2-5-2-7-2'
    ],
    chevronRight: ['m9 18 6-6-6-6'],
    plus: ['M5 12h14', 'M12 5v14'],
    arrowUpRight: ['M7 7h10v10', 'M7 17 17 7'],
    download: ['M12 15V3', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5']
  };
  var CREST_LOGO_PATH = 'M7.673 1.5 L7.705 1.516 L7.705 6.291 L7.385 6.451 L7.13 6.69 L6.938 7.074 L6.89 7.441 L6.97 7.776 L7.114 8.032 L7.401 8.303 L7.705 8.463 L7.784 14.5 L7.705 14.436 L7.193 12.935 L6.619 11.529 L5.932 10.108 L5.085 8.687 L4.255 7.633 L4.271 7.393 L5.069 6.323 L6.219 4.391 L7.673 1.5 Z M8.264 1.5 L8.359 1.612 L8.807 2.618 L9.988 4.886 L10.819 6.259 L11.745 7.537 L10.851 8.671 L10.292 9.581 L9.829 10.443 L9.238 11.705 L8.854 12.631 L8.216 14.42 L8.184 14.484 L8.136 14.484 L8.216 8.447 L8.487 8.319 L8.727 8.128 L8.95 7.76 L9.014 7.505 L8.982 7.074 L8.87 6.818 L8.631 6.531 L8.232 6.323 L8.232 1.596 L8.264 1.5 Z';

  var DEFAULTS = {
    brand: 'Crest IDE',
    tag: '',
    homeHref: '/',
    links: [],
    github: '',
    cta: null,
    active: '',
    mount: '',
    menuLabel: 'Menu',
    navLabel: 'Main Navigation'
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function svgIcon(paths, filled) {
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', filled ? '0 0 16 16' : '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (filled) {
      svg.setAttribute('fill', 'currentColor');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
    }
    paths.forEach(function (d) {
      var p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  function crestLogo() {
    var svg = svgIcon([CREST_LOGO_PATH], true);
    svg.className.baseVal = 'cn-logo';
    return svg;
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href || '');
  }

  function isActiveHref(cfg, href) {
    if (cfg.active) return href === cfg.active;
    try {
      var u = new URL(href, global.location.href);
      return u.origin === global.location.origin && u.pathname === global.location.pathname;
    } catch (e) { return false; }
  }

  function fillLink(a, item, cfg) {
    a.textContent = '';
    a.appendChild(el('span', '', item.label));
    if (isActiveHref(cfg, item.href)) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
    if (item.external || isExternal(item.href)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noreferrer');
      a.appendChild(svgIcon(ICONS.arrowUpRight));
    }
    return a;
  }

  function plainLink(item, cfg, className) {
    var a = el('a', className);
    a.setAttribute('href', item.href);
    return fillLink(a, item, cfg);
  }

  function githubLink(cfg, className) {
    var gh = typeof cfg.github === 'string' ? { href: cfg.github, label: 'GitHub' } : (cfg.github || {});
    if (!gh.href) return null;
    var a = el('a', className || 'cn-gh');
    a.setAttribute('href', gh.href);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noreferrer');
    a.appendChild(svgIcon(ICONS.github));
    a.appendChild(el('span', '', gh.label || 'GitHub'));
    return a;
  }

  function ctaLink(cfg, className) {
    if (!cfg.cta || !cfg.cta.href) return null;
    var a = el('a', className || 'cn-cta');
    a.setAttribute('href', cfg.cta.href);
    a.appendChild(svgIcon(ICONS.download));
    a.appendChild(el('span', '', cfg.cta.label || 'Download'));
    return a;
  }

  function buildFlyout(item, cfg) {
    var wrap = el('div', 'cn-flyout');
    var groupActive = (item.children || []).some(function (c) { return isActiveHref(cfg, c.href); });
    if (groupActive) wrap.classList.add('active');
    var id = 'cn-flyout-' + (++uid);
    var btn = el('button', 'cn-flyout-btn');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    btn.appendChild(el('span', '', item.label));
    var chev = el('span', 'cn-chevron');
    chev.setAttribute('aria-hidden', 'true');
    chev.appendChild(svgIcon(ICONS.chevronRight));
    btn.appendChild(chev);
    var menu = el('div', 'cn-flyout-menu');
    menu.id = id;
    var panel = el('div', 'cn-menu-panel');
    (item.children || []).forEach(function (child) {
      panel.appendChild(plainLink(child, cfg, 'cn-menu-link'));
    });
    menu.appendChild(panel);
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    return wrap;
  }

  function buildAccordion(item, cfg) {
    var group = el('div', 'cn-acc');
    var groupActive = (item.children || []).some(function (c) { return isActiveHref(cfg, c.href); });
    if (groupActive) group.classList.add('active');
    var id = 'cn-acc-' + (++uid);
    var btn = el('button', 'cn-acc-btn');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    btn.appendChild(el('span', '', item.label));
    var icon = el('span', 'cn-acc-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.appendChild(svgIcon(ICONS.plus));
    btn.appendChild(icon);
    var list = el('ul', 'cn-acc-items');
    list.id = id;
    list.hidden = true;
    (item.children || []).forEach(function (child) {
      var li = el('li');
      li.appendChild(plainLink(child, cfg, 'cn-screen-link'));
      list.appendChild(li);
    });
    group.appendChild(btn);
    group.appendChild(list);
    return group;
  }

  function render(cfg) {
    var header = el('header', 'cn-nav');
    header.setAttribute('data-cn-mounted', '1');
    var inner = el('div', 'cn-nav-inner');

    var brand = el('a', 'cn-brand');
    brand.setAttribute('href', cfg.homeHref || '/');
    brand.appendChild(crestLogo());
    var brandText = el('span');
    brandText.appendChild(document.createTextNode(cfg.brand));
    var dot = el('em', '', '.');
    brandText.appendChild(dot);
    brand.appendChild(brandText);
    inner.appendChild(brand);

    if (cfg.tag) {
      var tag = el('span', 'cn-tag');
      tag.appendChild(el('span', 'cn-tag-dot'));
      tag.appendChild(el('span', '', cfg.tag));
      inner.appendChild(tag);
    }

    inner.appendChild(el('span', 'cn-spacer'));

    var nav = el('nav', 'cn-links');
    nav.setAttribute('aria-label', cfg.navLabel);
    cfg.links.forEach(function (item) {
      if (item.children && item.children.length) inner && nav.appendChild(buildFlyout(item, cfg));
      else nav.appendChild(plainLink(item, cfg, 'cn-nav-link'));
    });
    inner.appendChild(nav);

    var gh = githubLink(cfg);
    if (gh) inner.appendChild(gh);
    var cta = ctaLink(cfg);
    if (cta) inner.appendChild(cta);

    var burger = el('button', 'cn-hamburger');
    burger.type = 'button';
    burger.setAttribute('aria-label', cfg.menuLabel || 'Menu');
    burger.setAttribute('aria-expanded', 'false');
    var bars = el('span', 'container');
    bars.setAttribute('aria-hidden', 'true');
    bars.appendChild(el('span', 'top'));
    bars.appendChild(el('span', 'middle'));
    bars.appendChild(el('span', 'bottom'));
    burger.appendChild(bars);
    inner.appendChild(burger);
    header.appendChild(inner);

    var screen = el('div', 'cn-screen');
    screen.id = 'cn-screen';
    var container = el('div', 'cn-screen-container');
    var screenNav = el('nav', 'cn-screen-menu');
    screenNav.setAttribute('aria-label', cfg.navLabel);
    cfg.links.forEach(function (item) {
      if (item.children && item.children.length) screenNav.appendChild(buildAccordion(item, cfg));
      else screenNav.appendChild(plainLink(item, cfg, 'cn-screen-link'));
    });
    container.appendChild(screenNav);
    var foot = el('div', 'cn-screen-foot');
    var gh2 = githubLink(cfg);
    if (gh2) foot.appendChild(gh2);
    var cta2 = ctaLink(cfg);
    if (cta2) foot.appendChild(cta2);
    if (gh2 || cta2) container.appendChild(foot);
    screen.appendChild(container);

    return { header: header, screen: screen };
  }

  function reducedMotion() {
    return typeof global.matchMedia === 'function' &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function wire(cfg) {
    var header = document.querySelector('.cn-nav');
    var screen = document.querySelector('.cn-screen');
    var burger = document.querySelector('.cn-hamburger');
    if (!header || !screen || !burger) return;
    if (header.getAttribute('data-cn-wired') === '1') return;
    header.setAttribute('data-cn-wired', '1');

    var open = false;
    var lockToken = 0;
    var savedOverflow = '';
    var savedHtmlOverflow = '';
    var savedGutter;
    var gutterTouched = false;
    var inertTargets = [];

    function lockScroll() {
      var docEl = document.documentElement;
      var hasScrollbar = global.innerWidth > docEl.clientWidth;
      if (hasScrollbar && getComputedStyle(docEl).scrollbarGutter.indexOf('stable') === -1) {
        savedGutter = docEl.style.scrollbarGutter;
        docEl.style.scrollbarGutter = 'stable';
        gutterTouched = true;
      }
      savedOverflow = document.body.style.overflow;
      savedHtmlOverflow = docEl.style.overflow;
      document.body.style.overflow = 'hidden';
      docEl.style.overflow = 'hidden';
    }
    function unlockScroll() {
      document.body.style.overflow = savedOverflow || '';
      document.documentElement.style.overflow = savedHtmlOverflow || '';
      if (gutterTouched) {
        document.documentElement.style.scrollbarGutter = savedGutter || '';
        gutterTouched = false;
        savedGutter = undefined;
      }
    }
    function setInert(on) {
      var children = document.body.children;
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        var tag = child.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK') continue;
        if (child.classList && (child.classList.contains('cn-nav') || child.classList.contains('cn-screen'))) continue;
        if (on) {
          inertTargets.push(child);
          if ('inert' in child) child.inert = true;
          else child.setAttribute('aria-hidden', 'true');
        }
      }
      if (!on) {
        inertTargets.forEach(function (child) {
          if ('inert' in child) child.inert = false;
          else child.removeAttribute('aria-hidden');
        });
        inertTargets = [];
      }
    }
    function resetAccordions() {
      screen.querySelectorAll('.cn-acc.open').forEach(function (group) {
        group.classList.remove('open');
        var btn = group.querySelector('.cn-acc-btn');
        var list = group.querySelector('.cn-acc-items');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (list) list.hidden = true;
      });
    }
    function openScreen() {
      if (open) return;
      open = true;
      lockToken++;
      burger.classList.add('active');
      burger.setAttribute('aria-expanded', 'true');
      screen.classList.add('open');
      lockScroll();
      setInert(true);
    }
    function closeScreen() {
      if (!open) return;
      open = false;
      var token = ++lockToken;
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      screen.classList.remove('open');
      resetAccordions();
      setInert(false);
      setTimeout(function () {
        if (token === lockToken && !open) unlockScroll();
      }, reducedMotion() ? 0 : 250);
    }
    function toggleScreen() { if (open) closeScreen(); else openScreen(); }

    burger.addEventListener('click', toggleScreen);

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (open) { closeScreen(); burger.focus(); }
    });

    screen.addEventListener('click', function (e) {
      var target = e.target;
      var link = target && typeof target.closest === 'function' ? target.closest('a') : null;
      if (link && screen.contains(link)) { closeScreen(); return; }
      if (target === screen) closeScreen();
    });

    global.addEventListener('popstate', function () { closeScreen(); });

    if (typeof global.matchMedia === 'function') {
      var mq = global.matchMedia('(min-width: 48rem)');
      var onMq = function (ev) { if (ev.matches) closeScreen(); };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMq);
      else if (typeof mq.addListener === 'function') mq.addListener(onMq);
    }

    screen.querySelectorAll('.cn-acc-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.parentNode;
        var list = group.querySelector('.cn-acc-items');
        var willOpen = !group.classList.contains('open');
        group.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (list) list.hidden = !willOpen;
      });
    });

    document.querySelectorAll('.cn-flyout').forEach(function (wrap) {
      var btn = wrap.querySelector('.cn-flyout-btn');
      var menu = wrap.querySelector('.cn-flyout-menu');
      if (!btn || !menu) return;
      var flyOpen = false;
      var openedByHover = false;
      function setFly(v) {
        flyOpen = v;
        btn.setAttribute('aria-expanded', v ? 'true' : 'false');
        if (!v) openedByHover = false;
      }
      function onLeave(e) {
        if (!e || e.pointerType !== 'mouse') return;
        var to = e.relatedTarget;
        if (to && (btn.contains(to) || menu.contains(to))) return;
        if (flyOpen) setFly(false);
      }
      btn.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        if (!flyOpen) { setFly(true); openedByHover = true; }
      });
      wrap.addEventListener('pointerleave', onLeave);
      menu.addEventListener('pointerleave', onLeave);
      btn.addEventListener('click', function () {
        if (flyOpen && openedByHover) { openedByHover = false; return; }
        openedByHover = false;
        setFly(!flyOpen);
      });
      document.addEventListener('pointerdown', function (e) {
        if (flyOpen && !wrap.contains(e.target)) setFly(false);
      });
      document.addEventListener('focusin', function (e) {
        if (flyOpen && !wrap.contains(e.target)) setFly(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !flyOpen) return;
        var restore = wrap.contains(document.activeElement);
        setFly(false);
        if (restore) btn.focus();
      });
      global.addEventListener('popstate', function () { if (flyOpen) setFly(false); });
    });

    function setUnderlineOrigin(e) {
      var t = e.target;
      if (!(t instanceof Element)) return;
      var link = t.closest ? t.closest('.cn-nav-link, .cn-flyout') : null;
      if (!link) return;
      var rect = link.getBoundingClientRect();
      var side = e.clientX < rect.left + rect.width / 2 ? 'left' : 'right';
      link.style.setProperty('--underline-origin', side);
    }
    document.addEventListener('pointerenter', setUnderlineOrigin, true);
    document.addEventListener('pointerleave', setUnderlineOrigin, true);
  }

  function applyActive(cfg) {
    if (!cfg.active) return;
    document.querySelectorAll('.cn-nav a[href], .cn-screen a[href], .cn-flyout-menu a[href]').forEach(function (a) {
      if (a.getAttribute('href') === cfg.active) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  function mount(opts) {
    var cfg = {};
    var k;
    for (k in DEFAULTS) cfg[k] = DEFAULTS[k];
    if (opts) for (k in opts) cfg[k] = opts[k];

    var existing = document.querySelector('.cn-nav');
    if (existing) {
      applyActive(cfg);
      wire(cfg);
      return existing;
    }
    var built = render(cfg);
    if (cfg.mount) {
      var target = document.querySelector(cfg.mount);
      if (target && target.parentNode) target.parentNode.insertBefore(built.header, target);
      else document.body.insertBefore(built.header, document.body.firstChild);
    } else {
      document.body.insertBefore(built.header, document.body.firstChild);
    }
    document.body.appendChild(built.screen);
    wire(cfg);
    return built.header;
  }

  global.CrestNav = { mount: mount, version: VERSION };

  function autoMount() {
    var cfg = global.CrestNavConfig;
    if (cfg) { mount(cfg); return; }
    if (document.querySelector('.cn-nav')) wire(DEFAULTS);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount);
  else autoMount();
})(typeof window !== 'undefined' ? window : globalThis);
