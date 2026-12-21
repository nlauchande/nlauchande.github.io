/* Natu Lauchande — site behaviour.
   Everything here is an enhancement: the pages read fine with JavaScript off. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var SVG = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    if (text != null) node.textContent = text;
    return node;
  }
  function svg(tag, attrs, text) {
    var node = document.createElementNS(SVG, tag);
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------------- Theme ---------------- */
  $$('[data-toggle-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  /* ---------------- Search palette ---------------- */
  (function palette() {
    var box = $('[data-palette]');
    if (!box) return;
    var input = $('[data-palette-input]', box);
    var list = $('[data-palette-list]', box);
    var items = null, shown = [], active = 0, lastFocus = null;
    var indexUrl = (document.currentScript && document.currentScript.src || '').replace(/assets\/js\/site\.js.*$/, 'search.json');

    function load() {
      if (items) return Promise.resolve(items);
      return fetch(indexUrl).then(function (r) { return r.json(); }).then(function (data) {
        items = data; return items;
      }).catch(function () { items = []; return items; });
    }
    function render() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      shown = (items || []).filter(function (it) {
        var hay = (it.l + ' ' + it.t).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      }).slice(0, 40);
      active = Math.min(active, Math.max(shown.length - 1, 0));
      list.textContent = '';
      if (!shown.length) {
        list.appendChild(el('li', { 'class': 'empty' }, items && items.length ? 'Nothing matches that.' : 'Loading…'));
        return;
      }
      shown.forEach(function (it, i) {
        var li = el('li', { role: 'option', 'aria-selected': i === active ? 'true' : 'false' });
        li.appendChild(el('span', {}, it.l));
        li.appendChild(el('span', {}, it.t));
        li.addEventListener('click', function () { go(it); });
        li.addEventListener('mousemove', function () { if (active !== i) { active = i; mark(); } });
        list.appendChild(li);
      });
    }
    function mark() {
      $$('li', list).forEach(function (li, i) {
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');
        if (i === active) li.scrollIntoView({ block: 'nearest' });
      });
    }
    function go(it) { close(); window.location.href = it.u; }
    function open() {
      if (!box.hidden) return;
      lastFocus = document.activeElement;
      box.hidden = false; input.value = ''; active = 0;
      render(); input.focus();
      load().then(render);
    }
    function close() {
      box.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    $$('[data-open-palette]').forEach(function (b) { b.addEventListener('click', open); });
    $$('[data-close-palette]', box).forEach(function (b) { b.addEventListener('click', close); });
    input.addEventListener('input', function () { active = 0; render(); });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) || e.target.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); open(); return; }
      if (box.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, shown.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); mark(); }
      else if (e.key === 'Enter' && shown[active]) { e.preventDefault(); go(shown[active]); }
      else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
    });
  })();

  /* ---------------- Radar ---------------- */
  (function radar() {
    var wrap = $('[data-radar]');
    if (!wrap) return;
    var plot = $('[data-radar-plot]', wrap);
    var detail = $('[data-radar-detail]', wrap);
    var blips = $$('.blip', wrap);
    var quads = $$('.radar__quad', wrap).map(function (q) { return { id: q.getAttribute('data-quadrant'), name: $('h3', q).textContent }; });
    var C = 300, R = 268;
    /* ring id -> [inner radius, outer radius]. Inner rings are wider: that is where most blips live. */
    var bands = { adopt: [34, 112], trial: [112, 172], assess: [172, 226], hold: [226, R] };
    var ringOrder = ['adopt', 'trial', 'assess', 'hold'];
    var ringNames = {};
    blips.forEach(function (b) { ringNames[b.getAttribute('data-ring')] = b.getAttribute('data-ring-name'); });

    var s = svg('svg', { viewBox: '0 0 600 600', role: 'img', 'aria-label': 'Technology radar' });
    var fills = { adopt: 0.13, trial: 0.085, assess: 0.045 };
    ['assess', 'trial', 'adopt'].forEach(function (id) {
      s.appendChild(svg('circle', { cx: C, cy: C, r: bands[id][1], 'class': 'radar-band', 'fill-opacity': fills[id] }));
    });
    ringOrder.forEach(function (id) { s.appendChild(svg('circle', { cx: C, cy: C, r: bands[id][1], 'class': 'radar-ring' })); });
    s.appendChild(svg('line', { x1: C - R, y1: C, x2: C + R, y2: C, 'class': 'radar-axis' }));
    s.appendChild(svg('line', { x1: C, y1: C - R, x2: C, y2: C + R, 'class': 'radar-axis' }));

    /* slow sweep, purely decorative */
    var sweep = svg('g', { 'class': 'radar-sweep' });
    var a0 = -Math.PI / 2, a1 = a0 + Math.PI / 7;
    sweep.appendChild(svg('path', {
      d: 'M' + C + ' ' + C + ' L' + (C + R * Math.cos(a0)) + ' ' + (C + R * Math.sin(a0)) +
         ' A' + R + ' ' + R + ' 0 0 1 ' + (C + R * Math.cos(a1)) + ' ' + (C + R * Math.sin(a1)) + ' Z',
      'class': 'radar-band', 'fill-opacity': 0.07
    }));
    s.appendChild(sweep);

    ringOrder.forEach(function (id) {
      var mid = id === 'adopt' ? (bands[id][1] + 10) / 2 + 22 : (bands[id][0] + bands[id][1]) / 2;
      s.appendChild(svg('text', { x: C + mid, y: C - 7, 'text-anchor': 'middle', 'class': 'radar-ringlabel' }, ringNames[id] || id));
    });
    var corners = [[592, 16, 'end'], [592, 594, 'end'], [8, 594, 'start'], [8, 16, 'start']];
    quads.forEach(function (q, i) {
      var c = corners[i % 4];
      s.appendChild(svg('text', { x: c[0], y: c[1], 'text-anchor': c[2], 'class': 'radar-qlabel' }, q.name));
    });

    /* Place blips: spread evenly by angle inside their quadrant and ring, on two alternating tracks. */
    var cells = {};
    blips.forEach(function (b) {
      var key = b.getAttribute('data-quadrant-index') + ':' + b.getAttribute('data-ring');
      (cells[key] = cells[key] || []).push(b);
    });
    var nodes = {};
    Object.keys(cells).forEach(function (key) {
      var parts = key.split(':'), qi = +parts[0], ring = parts[1], group = cells[key];
      var band = bands[ring], pad = ring === 'adopt' ? 14 : 9;
      group.forEach(function (b, k) {
        var deg = qi * 90 + pad + (k + 0.5) / group.length * (90 - 2 * pad);
        var track = group.length === 1 ? 0.5 : (k % 2 ? 0.72 : 0.3);
        var rad = band[0] + (band[1] - band[0]) * track;
        var ang = (deg - 90) * Math.PI / 180;
        var x = C + rad * Math.cos(ang), y = C + rad * Math.sin(ang);
        var id = b.getAttribute('data-blip');
        var g = svg('g', { 'class': 'radar-blip', 'data-ring': ring, 'data-blip': id, transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' });
        g.appendChild(svg('title', {}, b.getAttribute('data-name') + ' — ' + b.getAttribute('data-ring-name')));
        g.appendChild(svg('circle', { r: 17, 'class': 'hit' }));
        g.appendChild(svg('circle', { r: 11, 'class': 'dot' }));
        g.appendChild(svg('text', {}, id));
        g.addEventListener('mouseenter', function () { show(id); });
        g.addEventListener('mouseleave', function () { show(locked); });
        g.addEventListener('click', function () { lock(id); });
        s.appendChild(g);
        nodes[id] = { g: g, li: b };
      });
    });
    plot.appendChild(s);

    var locked = null;
    function show(id) {
      Object.keys(nodes).forEach(function (k) {
        nodes[k].g.classList.toggle('is-active', k === id);
        nodes[k].li.classList.toggle('is-active', k === id);
      });
      detail.textContent = '';
      if (!id || !nodes[id]) {
        detail.appendChild(el('p', { 'class': 'radar__detail-empty' }, 'Hover or tap a blip to see why it sits where it does.'));
        return;
      }
      var b = nodes[id].li;
      var q = quads[+b.getAttribute('data-quadrant-index')];
      detail.appendChild(el('p', { 'class': 'where' }, b.getAttribute('data-ring-name') + ' · ' + (q ? q.name : '')));
      detail.appendChild(el('h4', {}, id + '. ' + b.getAttribute('data-name')));
      detail.appendChild(el('p', {}, b.getAttribute('data-note')));
      detail.appendChild(el('a', { href: b.getAttribute('data-url') }, 'Evidence: ' + b.getAttribute('data-evidence') + ' →'));
    }
    function lock(id) {
      locked = locked === id ? null : id;
      blips.forEach(function (b) {
        var on = b.getAttribute('data-blip') === locked;
        b.classList.toggle('is-open', on);
        $('.blip__btn', b).setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      show(locked);
    }
    blips.forEach(function (b) {
      var id = b.getAttribute('data-blip'), btn = $('.blip__btn', b);
      btn.addEventListener('click', function () { lock(id); });
      btn.addEventListener('mouseenter', function () { show(id); });
      btn.addEventListener('focus', function () { show(id); });
      btn.addEventListener('mouseleave', function () { show(locked); });
      btn.addEventListener('blur', function () { show(locked); });
    });

    $$('[data-ring-filter]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ring = btn.getAttribute('data-ring-filter');
        $$('[data-ring-filter]', wrap).forEach(function (b) {
          var on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        Object.keys(nodes).forEach(function (k) {
          var match = ring === 'all' || nodes[k].li.getAttribute('data-ring') === ring;
          nodes[k].g.classList.toggle('is-dim', !match);
          nodes[k].li.classList.toggle('is-hidden', !match);
        });
        $$('.radar__quad', wrap).forEach(function (q) { q.hidden = !$$('.blip:not(.is-hidden)', q).length; });
      });
    });
  })();

  /* ---------------- Writing list ---------------- */
  var writing = (function () {
    var list = $('[data-writing]');
    if (!list) return null;
    var LIMIT = 8, expanded = false, theme = 'all';
    var more = $('[data-writing-more]');

    function sort() {
      $$('li', list).sort(function (a, b) {
        return a.getAttribute('data-date') < b.getAttribute('data-date') ? 1 : -1;
      }).forEach(function (li) { list.appendChild(li); });
    }
    function apply() {
      var n = 0;
      $$('li', list).forEach(function (li) {
        var match = theme === 'all' || li.getAttribute('data-theme') === theme;
        var visible = match && (expanded || theme !== 'all' || n < LIMIT);
        if (match) n++;
        li.hidden = !visible;
      });
      if (more) more.hidden = expanded || theme !== 'all' || n <= LIMIT;
    }
    $$('[data-theme-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        theme = btn.getAttribute('data-theme-filter');
        $$('[data-theme-filter]').forEach(function (b) {
          var on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        apply();
      });
    });
    if (more) more.addEventListener('click', function () { expanded = true; apply(); });
    sort(); apply();

    return {
      /* Add an article found live on DEV that is not in _data/writing.yml yet. */
      add: function (a) {
        var known = $$('a', list).some(function (x) { return x.href.split('?')[0] === a.url.split('?')[0]; });
        if (known) return;
        var date = (a.published_at || '').slice(0, 10);
        var li = el('li', { 'data-date': date, 'data-theme': '' });
        var d = new Date(date + 'T00:00:00Z');
        li.appendChild(el('time', { datetime: date }, d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })));
        li.appendChild(el('a', { href: a.url }, a.title));
        var meta = el('span', { 'class': 'writing__meta' });
        meta.appendChild(el('span', { 'class': 'tag is-new' }, 'New'));
        meta.appendChild(el('span', { 'class': 'tag' }, 'DEV'));
        li.appendChild(meta);
        list.appendChild(li);
        sort(); apply();
      }
    };
  })();

  /* ---------------- Live numbers from public APIs ---------------- */
  (function live() {
    var cfgNode = $('#site-config');
    if (!cfgNode || !window.fetch) return;
    var cfg;
    try { cfg = JSON.parse(cfgNode.textContent); } catch (e) { return; }
    var KEY = 'nl-live-v1', TTL = 60 * 60 * 1000;

    function cached() {
      try {
        var c = JSON.parse(localStorage.getItem(KEY) || 'null');
        return c && (Date.now() - c.t < TTL) ? c : null;
      } catch (e) { return null; }
    }
    function getJSON(url) {
      return fetch(url, { headers: { Accept: 'application/json' } }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
    }
    function settle(p) { return p.then(function (v) { return v; }, function () { return null; }); }

    function ago(iso) {
      var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
      if (days <= 0) return 'today';
      if (days === 1) return 'yesterday';
      if (days < 14) return days + ' days ago';
      if (days < 60) return Math.round(days / 7) + ' weeks ago';
      if (days < 335) return Math.round(days / 30.4) + ' months ago';
      var years = Math.max(1, Math.round(days / 365));
      return years === 1 ? 'a year ago' : years + ' years ago';
    }
    function slim(repos) {
      return (repos || []).filter(function (r) { return !r.private; }).map(function (r) {
        return { n: r.name, f: r.full_name, u: r.html_url, s: r.stargazers_count, p: r.pushed_at, k: r.fork };
      });
    }

    function paint(data) {
      var all = (data.user || []).concat(data.orgs || []);
      if (data.user && data.user.length) {
        $$('[data-repo-count]').forEach(function (n) { n.textContent = data.user.length; });
      }
      var byName = {};
      all.forEach(function (r) { byName[r.f.toLowerCase()] = r; });
      $$('[data-repo]').forEach(function (card) {
        var r = byName[(card.getAttribute('data-repo') || '').toLowerCase()];
        if (!r) return;
        var stars = $('[data-stars]', card), pushed = $('[data-pushed]', card);
        if (stars && r.s > 0) { stars.textContent = '★ ' + r.s; stars.hidden = false; stars.title = r.s + ' GitHub stars'; }
        if (pushed && r.p) { pushed.textContent = 'updated ' + ago(r.p); pushed.hidden = false; }
      });
      var recent = all.filter(function (r) { return !r.k && r.n !== '.github' && r.p; })
        .sort(function (a, b) { return a.p < b.p ? 1 : -1; });
      var strip = $('[data-shipped]'), stripList = $('[data-shipped-list]');
      if (strip && stripList && recent.length) {
        stripList.textContent = '';
        recent.slice(0, 4).forEach(function (r, i) {
          if (i) stripList.appendChild(document.createTextNode(' · '));
          stripList.appendChild(el('a', { href: r.u }, r.n));
          stripList.appendChild(document.createTextNode(' ' + ago(r.p)));
        });
        strip.hidden = false;
      }
      var last = $('[data-last-push]'), fallback = $('[data-last-push-fallback]');
      if (last && recent.length) {
        last.textContent = '';
        last.appendChild(document.createTextNode('Last public push: '));
        last.appendChild(el('a', { href: recent[0].u }, recent[0].n));
        last.appendChild(document.createTextNode(', ' + ago(recent[0].p) + '.'));
        last.hidden = false;
        if (fallback) fallback.hidden = true;
      }
      if (data.zen) {
        if (data.zen.views) $$('[data-zenodo-views]').forEach(function (n) { n.textContent = data.zen.views.toLocaleString('en'); });
        if (data.zen.downloads) $$('[data-zenodo-downloads]').forEach(function (n) { n.textContent = ', ' + data.zen.downloads.toLocaleString('en') + ' downloads'; });
      }
      if (writing && data.dev) data.dev.forEach(writing.add);
    }

    var hit = cached();
    if (hit) { paint(hit); return; }

    var gh = 'https://api.github.com/';
    var jobs = [
      settle(getJSON(gh + 'users/' + encodeURIComponent(cfg.githubUser) + '/repos?per_page=100&sort=pushed')),
      settle(Promise.all((cfg.githubOrgs || []).map(function (o) {
        return getJSON(gh + 'orgs/' + encodeURIComponent(o) + '/repos?per_page=100&sort=pushed');
      })).then(function (lists) { return [].concat.apply([], lists); })),
      settle(getJSON('https://dev.to/api/articles?username=' + encodeURIComponent(cfg.devUser) + '&per_page=30')),
      settle(getJSON('https://zenodo.org/api/records/' + encodeURIComponent(cfg.zenodoRecord)))
    ];
    Promise.all(jobs).then(function (res) {
      var data = {
        t: Date.now(),
        user: res[0] ? slim(res[0]) : null,
        orgs: res[1] ? slim(res[1]) : null,
        dev: res[2] ? res[2].map(function (a) { return { title: a.title, url: a.url, published_at: a.published_at }; }) : null,
        zen: res[3] && res[3].stats ? { views: res[3].stats.views, downloads: res[3].stats.downloads } : null
      };
      paint(data);
      /* Only cache a complete answer, so a rate-limited visit retries next time. */
      if (data.user && data.orgs && data.dev && data.zen) {
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
      }
    });
  })();

  /* ---------- Flagship tabs on the hero card ---------- */
  (function () {
    var root = document.querySelector('[data-flagship]');
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var cap = root.querySelector('[data-flagship-caption]');
    var captions = {
      'flag-vibecheck': cap ? cap.innerHTML : '',
      'flag-gradflow': 'A one-command local ML environment: <a href="https://github.com/nlauchande/gradflow">gradflow on GitHub</a>.',
      'flag-blobsmash': 'A file tool that runs fully in your browser: <a href="https://blobsmash.com/">blobsmash.com</a>.'
    };
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (cap) cap.innerHTML = captions[tab.getAttribute('aria-controls')] || '';
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        select(tabs[(i + d + tabs.length) % tabs.length], true);
      });
    });
  })();
})();
