/* Gargoyle component behaviours. One classic script, no dependencies, no network.
   Usage: Gargoyle.mount(rootElement). Every behaviour is opt-in through a data-g attribute. */
(function () {
  'use strict';
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var smooth = function (t) { return t * t * (3 - 2 * t); };
  var indian = function (n) { return Math.round(n).toLocaleString('en-IN'); };

  /* Single-select groups: tabs, segmented controls, swatches, view switches. */
  function select(root) {
    $$('[data-g="select"]', root).forEach(function (group) {
      group.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || !group.contains(b)) return;
        $$('button', group).forEach(function (x) {
          var on = x === b;
          x.classList.toggle('on', on);
          if (x.getAttribute('role') === 'tab') x.setAttribute('aria-selected', on);
          else x.setAttribute('aria-pressed', on);
        });
        group.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: b.dataset.value, button: b } }));
      });
    });
  }

  /* Devices: hotspots and legend rows that share a data-k. Toggling one updates both. */
  function devices(root) {
    var scopes = $$('[data-g="devices"]', root);
    scopes.forEach(function (scope) {
      var st = {};
      var keys = [];
      $$('[data-k]', scope).forEach(function (el) { if (keys.indexOf(el.dataset.k) < 0) keys.push(el.dataset.k); });
      keys.forEach(function (k) {
        var any = scope.querySelector('[data-k="' + k + '"].on');
        st[k] = !!any;
      });
      var all = scope.querySelector('[data-g-all]');
      function sync() {
        var every = true;
        keys.forEach(function (k) {
          var on = st[k];
          every = every && on;
          $$('[data-k="' + k + '"]', scope).forEach(function (el) {
            el.classList.toggle('on', on);
            el.setAttribute('aria-pressed', on);
            var lab = el.querySelector('[data-label]');
            if (lab) lab.textContent = on ? el.dataset.offText : el.dataset.onText;
          });
        });
        if (all) all.textContent = every ? 'All off' : 'All on';
        scope.dispatchEvent(new CustomEvent('g:devices', { detail: Object.assign({}, st) }));
      }
      $$('[data-k]', scope).forEach(function (el) {
        el.addEventListener('click', function () { st[el.dataset.k] = !st[el.dataset.k]; sync(); });
        el.addEventListener('pointerenter', function () {
          $$('.g-hs[data-k="' + el.dataset.k + '"]', scope).forEach(function (h) { if (h !== el) h.classList.add('hi'); });
        });
        el.addEventListener('pointerleave', function () {
          $$('.g-hs[data-k="' + el.dataset.k + '"]', scope).forEach(function (h) { h.classList.remove('hi'); });
        });
      });
      if (all) all.addEventListener('click', function () {
        var every = keys.every(function (k) { return st[k]; });
        keys.forEach(function (k) { st[k] = !every; });
        sync();
      });
      sync();
    });
  }

  /* Orbit scrubber: drag the track to set 0 to 359 degrees; the play button auto-rotates at 4 deg/s,
     pausing for 3.5 s after any manual input. Emits g:orbit (bubbling) with the azimuth; listens for g:orbit-set
     from the house scene. */
  function orbit(root) {
    $$('[data-g="orbit"]', root).forEach(function (el) {
      var track = el.querySelector('.g-track'), knob = el.querySelector('.g-knob'), deg = el.querySelector('.g-deg'), play = el.querySelector('.g-play');
      var az = +(el.dataset.az || 24), playing = el.dataset.play === 'true', drag = false, hold = 0, last = 0;
      function draw() {
        knob.style.left = (az / 360 * 100).toFixed(2) + '%';
        var d = Math.round(az) % 360;
        deg.textContent = String(d).padStart(3, '0') + '°';
        track.setAttribute('aria-valuenow', d);
        el.dispatchEvent(new CustomEvent('g:orbit', { bubbles: true, detail: { az: az } }));
      }
      // The 3D scene drives the scrubber back: a drag on the house, a turn toward a device, a hover pause.
      el.addEventListener('g:orbit-set', function (e) { az = ((e.detail.az % 360) + 360) % 360; hold = performance.now() + (e.detail.hold || 3500); draw(); });
      function fromX(x) { var r = track.getBoundingClientRect(); az = clamp((x - r.left) / r.width, 0, .9999) * 360; draw(); }
      track.addEventListener('pointerdown', function (e) { drag = true; track.setPointerCapture(e.pointerId); fromX(e.clientX); });
      track.addEventListener('pointermove', function (e) { if (drag) fromX(e.clientX); });
      var up = function () { drag = false; hold = performance.now() + 3500; };
      track.addEventListener('pointerup', up); track.addEventListener('pointercancel', up);
      track.addEventListener('keydown', function (e) {
        var step = e.shiftKey ? 30 : 5;
        if (e.key === 'ArrowRight') az = (az + step) % 360; else if (e.key === 'ArrowLeft') az = (az - step + 360) % 360; else return;
        e.preventDefault(); hold = performance.now() + 3500; draw();
      });
      if (play) {
        play.classList.toggle('on', playing);
        play.setAttribute('aria-pressed', playing);
        play.addEventListener('click', function () { playing = !playing; hold = 0; play.classList.toggle('on', playing); play.setAttribute('aria-pressed', playing); });
      }
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      function tick(now) {
        var dt = last ? Math.min((now - last) / 1000, .05) : 0; last = now;
        if (playing && !drag && now > hold && !reduce) { az = (az + dt * 4) % 360; draw(); }
        requestAnimationFrame(tick);
      }
      draw(); requestAnimationFrame(tick);
    });
  }

  /* Accordion: one open item at a time. The linked house scene (data-shots) watches the open row and walks
     its camera to that room; a legacy image set inside it would crossfade. */
  function rooms(root) {
    $$('[data-g="rooms"]', root).forEach(function (list) {
      var items = $$(':scope > li', list);
      var shots = list.dataset.shots ? $$(list.dataset.shots + ' img', root) : [];
      items.forEach(function (li, i) {
        li.firstElementChild.addEventListener('click', function () {
          items.forEach(function (x, j) { x.classList.toggle('on', j === i); x.firstElementChild.setAttribute('aria-expanded', j === i); });
          shots.forEach(function (s, j) { s.classList.toggle('on', j === i); });
        });
      });
      // Auto-advance every 7s while at least 40% of the list is in view, until the visitor picks a room
      if (!items.length || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
      var timer = null, touched = false;
      var next = function () {
        var cur = items.findIndex(function (x) { return x.classList.contains('on'); });
        var k = (cur + 1) % items.length;
        items.forEach(function (x, j) { x.classList.toggle('on', j === k); x.firstElementChild.setAttribute('aria-expanded', j === k); });
        shots.forEach(function (s, j) { s.classList.toggle('on', j === k); });
      };
      list.addEventListener('click', function (e) { if (e.isTrusted) { touched = true; clearInterval(timer); timer = null; } });
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting && !touched && !timer) timer = setInterval(next, 7000);
          else if (!en.isIntersecting && timer) { clearInterval(timer); timer = null; }
        });
      }, { threshold: 0.4 }).observe(list);
    });
  }

  /* Range: mirrors its value into an <output> with a unit. */
  function ranges(root) {
    $$('input[type=range][data-out]', root).forEach(function (r) {
      var out = root.querySelector(r.dataset.out);
      var unit = r.dataset.unit || '';
      var f = function () { out.textContent = indian(+r.value) + unit; };
      r.addEventListener('input', f); f();
    });
  }

  /* Nav: solid after 40 px of scroll. */
  function nav(root) {
    $$('[data-g="nav"]', root).forEach(function (n) {
      var f = function () { n.classList.toggle('solid', window.scrollY > 40); };
      addEventListener('scroll', f, { passive: true }); f();
    });
  }


  /* Offers: two choices in a tray (role="radio" cards inside data-g="offers"); the lift slides to the chosen one.
     Arrow keys move between them; using a control inside a card chooses it. Fires g:select. */
  function offers(root) {
    $$('[data-g="offers"]', root).forEach(function (g) {
      var cards = $$('[role="radio"]', g);
      function choose(c, focus) {
        g.dataset.selected = cards.indexOf(c);
        cards.forEach(function (x) { x.setAttribute('aria-checked', String(x === c)); x.tabIndex = x === c ? 0 : -1; });
        if (focus) c.focus();
        g.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: c.dataset.value, button: c } }));
      }
      cards.forEach(function (c, i) {
        c.addEventListener('click', function (e) { if (!e.target.closest('.g-tipwrap') && c.getAttribute('aria-checked') !== 'true') choose(c); });
        c.addEventListener('input', function () { if (c.getAttribute('aria-checked') !== 'true') choose(c); });
        c.addEventListener('keydown', function (e) {
          if (e.target !== c) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(c); }
          else if (/^Arrow(Right|Down|Left|Up)$/.test(e.key)) {
            e.preventDefault();
            choose(cards[(i + (/Right|Down/.test(e.key) ? 1 : -1) + cards.length) % cards.length], true);
          }
        });
      });
      var on = cards.filter(function (c) { return c.getAttribute('aria-checked') === 'true'; })[0] || cards[0];
      if (on) { g.dataset.selected = cards.indexOf(on); cards.forEach(function (x) { x.setAttribute('aria-checked', String(x === on)); x.tabIndex = x === on ? 0 : -1; }); }
    });
  }

  /* Ruler: a range input (inside .g-ruler) drawn as ticks. Ink up to the handle, mist after it; the ticks near
     the handle rise while it is held, and settle when released. Add class "fixed" for a one-colour ruler. */
  function rulers(root) {
    var NS = 'http://www.w3.org/2000/svg';
    $$('.g-ruler', root).forEach(function (r) {
      var input = r.querySelector('input');
      var svg = r.querySelector('svg') || r.insertBefore(document.createElementNS(NS, 'svg'), r.firstChild);
      svg.setAttribute('aria-hidden', 'true');
      var now = document.createElementNS(NS, 'path'), later = document.createElementNS(NS, 'path');
      now.setAttribute('class', 'now'); later.setAttribute('class', 'later'); svg.appendChild(now); svg.appendChild(later);
      if (input && !r.querySelector('.g-ruler__handle')) { var h = document.createElement('div'); h.className = 'g-ruler__handle'; r.appendChild(h); }
      var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      var split = 0, heat = 0, pressed = false, raf = 0, last = 0;
      function aim() { if (!input) return 1; var a = +input.min || 0, b = +input.max || 100; return (input.value - a) / (b - a); }
      function approach(a, b, dt, ms) { var n = b + (a - b) * Math.exp(-dt / ms); return Math.abs(b - n) < .0004 ? b : n; }
      function paint(t) {
        raf = 0;
        var w = r.clientWidth; if (w < 2) return;
        var dt = clamp(t - (last || t), 1, 40); last = t;
        var to = aim(), hot = pressed ? 1 : 0;
        split = reduce ? to : approach(split, to, dt, 34);
        heat = reduce ? 0 : approach(heat, hot, dt, pressed ? 40 : 76);
        var n = Math.max(20, Math.floor(w / 6)), a = '', b = '';
        for (var i = 0; i <= n; i++) {
          var p = i / n, x = 1 + p * (w - 2), d = (p - split) * (w - 2) / 18;
          var hgt = (i % 10 === 0 ? 29 : i % 5 === 0 ? 25 : 20) + 9 * heat * Math.exp(-d * d / 2);
          var m = 'M' + x.toFixed(2) + ' ' + (22 - hgt / 2).toFixed(2) + 'v' + hgt.toFixed(2);
          if (p <= split + 1e-5) a += m; else b += m;
        }
        now.setAttribute('d', a); later.setAttribute('d', b);
        r.style.setProperty('--at', split.toFixed(4));
        if (split !== to || heat !== hot) raf = requestAnimationFrame(paint); else last = 0;
      }
      function wake() { if (!raf) raf = requestAnimationFrame(paint); }
      split = aim();
      if (input) {
        input.addEventListener('input', wake);
        input.addEventListener('pointerdown', function () { pressed = true; r.classList.add('pressed'); wake(); });
        var up = function () { pressed = false; r.classList.remove('pressed'); wake(); };
        input.addEventListener('pointerup', up); input.addEventListener('pointercancel', up); input.addEventListener('blur', up);
      }
      addEventListener('resize', wake);
      wake();
    });
  }

  /* tick(el, text): set a figure's text so only the digits that changed settle in: from below when the
     number rose, from above when it fell. Use for every live money figure. */
  function tick(el, text, dir) {
    var old = el.textContent;
    if (old === text) return;
    if (dir == null) {
      var a = parseFloat(old.replace(/[^\d.]/g, '')) || 0, b = parseFloat(text.replace(/[^\d.]/g, '')) || 0;
      dir = b >= a ? 1 : -1;
    }
    if (old.length !== text.length || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
    el.textContent = '';
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      if (c !== old.charAt(i) && /\d/.test(c)) {
        var s = document.createElement('span'); s.className = 'g-digit'; s.textContent = c;
        s.style.setProperty('--from', (dir > 0 ? .3 : -.3) + 'em'); el.appendChild(s);
      } else el.appendChild(document.createTextNode(c));
    }
  }

  /* Day picker: .g-day buttons grouped in .g-week inside .g-weeks, two weeks in view. Buttons with
     data-dir="-1" and "1" page by a week. The lift follows the chosen day. Fires g:select. */
  function dates(root) {
    $$('[data-g="dates"]', root).forEach(function (el) {
      var weeks = el.querySelector('.g-weeks'), prev = el.querySelector('[data-dir="-1"]'), next = el.querySelector('[data-dir="1"]');
      var weekEls = $$('.g-week', weeks), days = $$('.g-day', weeks), page = 0;
      var picked = days.filter(function (d) { return d.getAttribute('aria-checked') === 'true'; })[0] || days.filter(function (d) { return !d.disabled; })[0];
      var lastPage = function () { return Math.max(0, weekEls.length - 2); };
      function show(p) {
        page = clamp(p, 0, lastPage());
        var w = weekEls[0] ? weekEls[0].getBoundingClientRect().width + 24 : 0;
        weeks.style.setProperty('--week-x', (-page * w) + 'px');
        weekEls.forEach(function (wk, i) { wk.inert = i < page || i > page + 1; });
        if (prev) prev.disabled = page === 0;
        if (next) next.disabled = page >= lastPage();
      }
      function align() {
        if (!picked) return;
        var a = picked.getBoundingClientRect(), b = weeks.getBoundingClientRect();
        weeks.style.setProperty('--day-x', (a.left - b.left) + 'px');
        weeks.style.setProperty('--day-w', a.width + 'px');
      }
      function pick(d, focus) {
        if (!d || d.disabled) return;
        if (picked) picked.setAttribute('aria-checked', 'false');
        picked = d; d.setAttribute('aria-checked', 'true');
        var w = weekEls.indexOf(d.parentElement);
        if (w < page) show(w); else if (w > page + 1) show(w - 1);
        days.forEach(function (x) { x.tabIndex = x === d ? 0 : -1; });
        if (focus) d.focus();
        align();
        el.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: d.dataset.value, button: d } }));
      }
      days.forEach(function (d) {
        d.setAttribute('role', 'radio');
        d.setAttribute('aria-checked', String(d === picked));
        d.tabIndex = d === picked ? 0 : -1;
        d.addEventListener('click', function () { pick(d); });
      });
      weeks.addEventListener('keydown', function (e) {
        var i = days.indexOf(document.activeElement), step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (i < 0 || !step) return;
        e.preventDefault();
        for (var j = i + step; j >= 0 && j < days.length; j += step) if (!days[j].disabled) { pick(days[j], true); break; }
      });
      if (prev) prev.addEventListener('click', function () { show(page - 1); });
      if (next) next.addEventListener('click', function () { show(page + 1); });
      var w0 = picked ? weekEls.indexOf(picked.parentElement) : 0;
      show(w0 > 1 ? w0 - 1 : 0); align();
      requestAnimationFrame(function () { weeks.classList.add('ready'); });
      addEventListener('resize', function () {
        weeks.classList.remove('ready'); show(page); align();
        requestAnimationFrame(function () { weeks.classList.add('ready'); });
      });
    });
  }

  function mount(root) {
    root = root || document;
    select(root); devices(root); orbit(root); rooms(root); ranges(root); nav(root);
    offers(root); rulers(root); dates(root);
  }

  window.Gargoyle = { mount: mount, tick: tick, smooth: smooth, indian: indian, version: '1.1.0' };
})();
