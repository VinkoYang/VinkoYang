// =============================================================
// List filters — Research and Projects pages.
//
// Markup contract:
//   <form data-filter-form data-target="listId" data-noun="project">
//     <input type="search" name="q">
//     <fieldset data-tabs="focus"> radios named "focus" </fieldset>  (optional)
//     <select name="keyword" data-match="keywords" [data-searchable]>…</select>
//     <button type="reset" hidden>
//   </form>
//   <p data-filter-count role="status">
//   <div id="listId"> <article data-focus="1|2" data-start-year data-end-year>
//   <p data-filter-empty hidden>
//
// `data-match` names the card's data attribute (values split on "|");
// `data-match="year"` tests the start–end range instead. State lives in the
// URL, so a filtered list can be linked to: /research/?focus=1
//
// The <select>s hold the value and work alone without JS. Picker (below)
// draws a styled button + listbox over each one and writes back to it.
// =============================================================
(function () {
  'use strict';

  var form = document.querySelector('[data-filter-form]');
  if (!form) return;
  var list = document.getElementById(form.getAttribute('data-target'));
  if (!list) return;

  var toArray = function (x) { return Array.prototype.slice.call(x); };
  var cards = toArray(list.querySelectorAll('article'));
  var search = form.querySelector('input[name="q"]');
  var selects = toArray(form.querySelectorAll('select[data-match]'));
  var tabs = form.querySelector('[data-tabs]');
  var radios = tabs ? toArray(tabs.querySelectorAll('input[type="radio"]')) : [];
  var reset = form.querySelector('[type="reset"]');
  var count = document.querySelector('[data-filter-count]');
  var empty = document.querySelector('[data-filter-empty]');
  var noun = form.getAttribute('data-noun') || 'item';
  var pickers = [];

  function tabValue() {
    var on = radios.filter(function (r) { return r.checked; })[0];
    return on ? on.value : '';
  }

  function cardHas(card, key, value) {
    if (!value) return true;
    if (key === 'year') {
      var year = parseInt(value, 10);
      return year >= parseInt(card.getAttribute('data-start-year') || '0', 10) &&
             year <= parseInt(card.getAttribute('data-end-year') || '9999', 10);
    }
    return (card.getAttribute('data-' + key) || '').split('|').indexOf(value) >= 0;
  }

  function matchesQuery(card, query) {
    // Keywords and tech are not shown in the row, so search them too.
    return !query || (card.textContent + ' ' + (card.getAttribute('data-search') || ''))
      .toLowerCase().indexOf(query) >= 0;
  }

  // Cards that pass every filter except `skip`. The numbers beside each option
  // come from these, so they always say what choosing that option would show.
  function passing(skip) {
    var query = search.value.toLowerCase().trim();
    var tabKey = tabs && tabs.getAttribute('data-tabs');
    return cards.filter(function (card) {
      return matchesQuery(card, query) &&
        (!tabs || tabKey === skip || cardHas(card, tabKey, tabValue())) &&
        selects.every(function (s) {
          var key = s.getAttribute('data-match');
          return key === skip || cardHas(card, key, s.value);
        });
    });
  }

  function countIn(pool, key, value) {
    return pool.filter(function (card) { return cardHas(card, key, value); }).length;
  }

  // ----- Picker: styled listbox over a native <select> -----

  function Picker(select) {
    var id = 'picker-' + select.name;
    var wrap = select.parentNode;
    var name = wrap.querySelector('.sr-only').textContent;
    var options = toArray(select.options);
    var searchable = select.hasAttribute('data-searchable');
    var active = -1;
    var typed = '';
    var typedTimer;

    // The wrapper is a <label>; a button inside it would take label clicks
    // twice, so swap it for a plain element.
    var box = document.createElement('div');
    box.className = 'picker';
    wrap.parentNode.insertBefore(box, wrap);
    box.appendChild(select);
    wrap.remove();
    select.hidden = true;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'picker-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    btn.innerHTML = '<span class="picker-name"></span><span class="picker-value"></span>' +
      '<svg class="picker-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
    btn.firstChild.textContent = name;
    var value = btn.children[1];

    var pop = document.createElement('div');
    pop.className = 'picker-pop';
    var field = null;
    if (searchable) {
      field = document.createElement('input');
      field.type = 'text';
      field.className = 'picker-search';
      field.placeholder = 'Find a ' + name.toLowerCase();
      field.autocomplete = 'off';
      field.setAttribute('role', 'combobox');
      field.setAttribute('aria-expanded', 'true');
      field.setAttribute('aria-controls', id);
      field.setAttribute('aria-label', 'Find a ' + name.toLowerCase());
      pop.appendChild(field);
    }
    var menu = document.createElement('div');
    menu.id = id;
    menu.className = 'picker-list';
    menu.tabIndex = -1;
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', name);
    var none = document.createElement('p');
    none.className = 'picker-none';
    none.textContent = 'No match';
    none.hidden = true;

    var items = options.map(function (o, i) {
      var el = document.createElement('div');
      el.className = 'picker-option';
      el.id = id + '-' + i;
      el.setAttribute('role', 'option');
      var label = document.createElement('span');
      label.textContent = o.textContent;
      var n = document.createElement('span');
      n.className = 'picker-count';
      el.appendChild(label);
      el.appendChild(n);
      el.addEventListener('click', function () { choose(i); });
      el.addEventListener('pointermove', function () { if (active !== i) setActive(i, true); });
      menu.appendChild(el);
      return el;
    });
    pop.appendChild(menu);
    pop.appendChild(none);
    box.appendChild(btn);
    box.appendChild(pop);

    var keyTarget = field || menu;

    function shown() { return items.filter(function (el) { return !el.hidden; }); }

    function setActive(i, fromPointer) {
      if (items[active]) items[active].classList.remove('is-active');
      active = i;
      var el = items[i];
      if (!el) { keyTarget.removeAttribute('aria-activedescendant'); return; }
      el.classList.add('is-active');
      keyTarget.setAttribute('aria-activedescendant', el.id);
      if (!fromPointer) el.scrollIntoView({ block: 'nearest' });
    }

    function narrow(q) {
      items.forEach(function (el, i) {
        el.hidden = el.hasAttribute('data-none') ||
          (!!q && (i === 0 || options[i].textContent.toLowerCase().indexOf(q) < 0));
      });
      var first = shown()[0];
      none.hidden = !!first;
      setActive(first ? items.indexOf(first) : -1);
    }

    function isOpen() { return box.classList.contains('is-open'); }

    function open(instant) {
      pickers.forEach(function (p) { if (p.box !== box) p.close(); });
      if (field) field.value = '';
      narrow('');
      // Animate for the pointer only; keyboard users get it at once
      box.classList.toggle('is-instant', instant);
      box.classList.add('is-open');
      // Slide left just enough to stay on screen
      var room = document.documentElement.clientWidth - 12 - box.getBoundingClientRect().left - pop.offsetWidth;
      pop.style.left = Math.min(0, room) + 'px';
      pop.style.transformOrigin = Math.max(0, -room) + 'px 0';
      btn.setAttribute('aria-expanded', 'true');
      setActive(select.selectedIndex);
      keyTarget.focus({ preventScroll: true });
    }

    function close(returnFocus) {
      if (!isOpen()) return;
      box.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (returnFocus) btn.focus({ preventScroll: true });
    }

    function choose(i) {
      select.selectedIndex = i;
      close(true);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function move(step) {
      var s = shown();
      if (!s.length) return;
      var at = s.indexOf(items[active]) + step;
      setActive(items.indexOf(s[Math.max(0, Math.min(s.length - 1, at))]));
    }

    btn.addEventListener('click', function (e) {
      if (isOpen()) close(true); else open(e.detail === 0);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); }
    });
    if (field) field.addEventListener('input', function () { narrow(field.value.toLowerCase().trim()); });

    pop.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'PageDown') { e.preventDefault(); move(8); }
      else if (e.key === 'PageUp') { e.preventDefault(); move(-8); }
      else if (!field && e.key === 'Home') { e.preventDefault(); move(-items.length); }
      else if (!field && e.key === 'End') { e.preventDefault(); move(items.length); }
      else if (e.key === 'Enter' || (!field && e.key === ' ')) { e.preventDefault(); if (active >= 0) choose(active); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') { close(true); }   // Tab then moves on from the button
      else if (!field && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
        clearTimeout(typedTimer);
        typed += e.key.toLowerCase();
        typedTimer = setTimeout(function () { typed = ''; }, 600);
        var hit = options.findIndex(function (o) { return o.textContent.toLowerCase().indexOf(typed) === 0; });
        if (hit >= 0) setActive(hit);
      }
    });

    return {
      box: box,
      close: close,
      sync: function () {
        var on = !!select.value;
        box.classList.toggle('has-value', on);
        value.textContent = on ? options[select.selectedIndex].textContent : '';
        var key = select.getAttribute('data-match');
        var pool = passing(key);
        items.forEach(function (el, i) {
          var n = countIn(pool, key, options[i].value);
          el.lastChild.textContent = n;
          el.setAttribute('aria-selected', i === select.selectedIndex ? 'true' : 'false');
          // Leave out options that would empty the list
          el.toggleAttribute('data-none', n === 0 && i !== 0 && i !== select.selectedIndex);
        });
      }
    };
  }

  // ----- Tabs: slide one underline between the radio labels -----

  function syncTabs(instant) {
    if (!tabs) return;
    var on = radios.filter(function (r) { return r.checked; })[0];
    if (!on) return;
    var label = on.parentNode;
    tabs.classList.toggle('is-instant', !!instant);
    tabs.style.setProperty('--tab-x', label.offsetLeft + 'px');
    tabs.style.setProperty('--tab-w', label.offsetWidth + 'px');
    // Keep the chosen tab in view where the row scrolls sideways
    var left = label.offsetLeft - (tabs.clientWidth - label.offsetWidth) / 2;
    if (tabs.scrollWidth > tabs.clientWidth) {
      var calm = instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      tabs.scrollTo({ left: left, behavior: calm ? 'auto' : 'smooth' });
    }
  }

  // ----- Apply -----

  function apply(instant) {
    var visible = passing(null);
    var shown = visible.length;
    cards.forEach(function (card) { card.hidden = visible.indexOf(card) < 0; });

    if (tabs) {
      var tabKey = tabs.getAttribute('data-tabs');
      var pool = passing(tabKey);
      radios.forEach(function (r) {
        r.parentNode.querySelector('.filter-tab-count').textContent = countIn(pool, tabKey, r.value);
      });
    }

    var active = !!search.value.trim() || !!tabValue() || selects.some(function (s) { return !!s.value; });
    pickers.forEach(function (p) { p.sync(); });
    syncTabs(instant);
    reset.hidden = !active;
    empty.hidden = shown > 0;
    count.textContent = active
      ? shown + ' of ' + cards.length + ' ' + noun + 's'
      : cards.length + ' ' + noun + 's';
  }

  function saveToUrl() {
    var params = new URLSearchParams();
    if (search.value.trim()) params.set('q', search.value.trim());
    if (tabValue()) params.set(tabs.getAttribute('data-tabs'), tabValue());
    selects.forEach(function (s) { if (s.value) params.set(s.name, s.value); });
    var qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  function update() { apply(); saveToUrl(); }

  var params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  radios.forEach(function (r) {
    r.checked = r.value === (params.get(r.name) || '');
  });
  if (radios.length && !radios.some(function (r) { return r.checked; })) radios[0].checked = true;
  selects.forEach(function (s) {
    s.value = params.get(s.name) || '';
    if (s.selectedIndex < 0) s.value = '';   // unknown value in the URL
    pickers.push(Picker(s));
  });

  search.addEventListener('input', update);
  radios.concat(selects).forEach(function (el) { el.addEventListener('change', update); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function (e) {
    // Clear by hand: a native reset restores the values the page loaded with,
    // and the browser may count a restored filter among them.
    e.preventDefault();
    search.value = '';
    if (radios.length) radios[0].checked = true;
    selects.forEach(function (s) { s.value = ''; });
    search.focus({ preventScroll: true });   // the button is about to hide
    update();
  });
  document.addEventListener('pointerdown', function (e) {
    pickers.forEach(function (p) { if (!p.box.contains(e.target)) p.close(); });
  });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { syncTabs(true); }, 100);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncTabs(true); });

  apply(true);
})();
