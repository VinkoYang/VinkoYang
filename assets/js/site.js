// =============================================================
// site.js — Dark mode, publication filter, toggles, scroll effects,
//           copy bibtex, copy code, back-to-top, year badges
// =============================================================

(function () {
  'use strict';

  // ----- Dark Mode Toggle -----

  var toggle = document.getElementById('darkModeToggle');
  var icon = document.getElementById('themeIcon');

  function updateIcon() {
    if (!icon) return;
    var theme = document.documentElement.getAttribute('data-bs-theme');
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-moon';
    } else {
      icon.className = 'fa-solid fa-sun';
    }
  }

  if (toggle) {
    updateIcon();

    toggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-bs-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-bs-theme', next);
      localStorage.setItem('theme', next);
      updateIcon();
    });
  }

  // ----- Publication Expand/Collapse -----

  document.addEventListener('click', function (e) {
    var button = e.target.closest('[data-toggle-target]');
    if (!button) return;

    var targetId = button.getAttribute('data-toggle-target');
    var target = document.getElementById(targetId);
    if (!target) return;

    var isOpen = target.classList.toggle('show');
    button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // ----- Publication Search/Filter -----

  var searchInput = document.getElementById('pubSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var query = this.value.toLowerCase().trim();
      var entries = document.querySelectorAll('[data-pub-searchable]');

      entries.forEach(function (entry) {
        if (!query) {
          entry.style.display = '';
          return;
        }
        var text = entry.textContent.toLowerCase();
        entry.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  // ----- Strip internal-only fields from displayed BibTeX -----
  // Removes site-only fields (pdf, note, arxiv, project, slides, video, abbr,
  // data, data_end, keywords) so they don't appear in the BIB popup or get copied.

  var BIB_FIELD_STRIP = /^\s*(pdf|note|arxiv|project|slides|video|abbr|data|data_end|keywords)\s*=/i;

  document.querySelectorAll('[id^="bib-"] pre').forEach(function (pre) {
    var lines = pre.textContent.split('\n');
    pre.textContent = lines.filter(function (line) {
      return !BIB_FIELD_STRIP.test(line);
    }).join('\n');
  });

  // ----- Copy BibTeX Button -----

  document.querySelectorAll('.pub-collapse').forEach(function (collapse) {
    // Only add copy to bibtex blocks (id starts with "bib-")
    if (!collapse.id || !collapse.id.startsWith('bib-')) return;

    var pre = collapse.querySelector('pre');
    if (!pre) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'copy-wrapper';
    wrapper.style.position = 'relative';

    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    btn.title = 'Copy to clipboard';

    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
          btn.classList.remove('copied');
        }, 2000);
      });
    });

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    wrapper.appendChild(btn);
  });

  // ----- Copy Button on Code Blocks -----
  // kramdown wraps fenced code as div.highlighter-rouge > div.highlight > pre;
  // the Liquid {% highlight %} tag gives figure.highlight > pre. The outer
  // element becomes the positioned wrapper; the button reuses .copy-btn.

  document.querySelectorAll('div.highlighter-rouge, figure.highlight').forEach(function (block) {
    var pre = block.querySelector('pre');
    if (!pre || block.querySelector('.copy-btn')) return;

    block.classList.add('copy-wrapper');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    btn.title = 'Copy code';
    btn.setAttribute('aria-label', 'Copy code');

    btn.addEventListener('click', function () {
      var text = pre.textContent.replace(/\n+$/, '');
      var done = function () {
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
          btn.classList.remove('copied');
        }, 2000);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    block.appendChild(btn);
  });

  // ----- Publication Year Badges -----

  document.querySelectorAll('.pub-entry').forEach(function (entry) {
    var text = entry.textContent;
    // Match a 4-digit year in parentheses, common in citation format
    var match = text.match(/\((\d{4})\)/);
    if (match) {
      var badge = document.createElement('span');
      badge.className = 'year-badge';
      badge.textContent = match[1];
      entry.insertBefore(badge, entry.firstChild);
    }
  });

  // ----- Back to Top Button -----

  var topBtn = document.createElement('button');
  topBtn.className = 'back-to-top';
  topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
  topBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      topBtn.classList.add('visible');
    } else {
      topBtn.classList.remove('visible');
    }
  }, { passive: true });

  // ----- Navbar Scroll Shadow -----

  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ----- Site Search -----

  var searchToggleBtn = document.getElementById('searchToggle');
  var searchOverlay = document.getElementById('searchOverlay');
  var searchInputEl = document.getElementById('searchInput');
  var searchResultsEl = document.getElementById('searchResults');
  var searchData = null;

  var searchReturnFocus = null;

  function openSearch() {
    if (!searchOverlay) return;
    searchReturnFocus = document.activeElement;
    searchOverlay.classList.add('open');
    setTimeout(function () { searchInputEl.focus(); }, 100);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('open');
    searchInputEl.value = '';
    searchResultsEl.innerHTML = '';
    if (searchReturnFocus) searchReturnFocus.focus();
  }

  if (searchToggleBtn) {
    searchToggleBtn.addEventListener('click', openSearch);
  }

  if (searchOverlay) {
    searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('open')) {
      closeSearch();
    }
    // Cmd/Ctrl + K to open search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (searchOverlay && searchOverlay.classList.contains('open')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
  });

  // Keyboard: arrows move through the results, Tab stays inside the dialog
  if (searchOverlay) {
    searchOverlay.addEventListener('keydown', function (e) {
      if (['ArrowDown', 'ArrowUp', 'Tab'].indexOf(e.key) < 0) return;
      var stops = [searchInputEl].concat(Array.prototype.slice.call(searchResultsEl.querySelectorAll('a')));
      var back = e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey);
      var next = stops.indexOf(document.activeElement) + (back ? -1 : 1);
      e.preventDefault();
      stops[(next + stops.length) % stops.length].focus();
    });
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }

  // Text around the first match, with the match marked
  function snippetFor(text, q) {
    var at = text.toLowerCase().indexOf(q);
    if (at < 0) return escapeHtml(text.substring(0, 150).trim()) + (text.length > 150 ? '...' : '');
    var from = Math.max(0, at - 50);
    return (from > 0 ? '...' : '') + escapeHtml(text.substring(from, at)) +
      '<mark>' + escapeHtml(text.substring(at, at + q.length)) + '</mark>' +
      escapeHtml(text.substring(at + q.length, from + 170)) + (from + 170 < text.length ? '...' : '');
  }

  function loadSearchData(callback) {
    if (searchData) { callback(searchData); return; }
    fetch('/assets/search.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        searchData = data;
        callback(data);
      })
      .catch(function () {
        searchResultsEl.innerHTML = '<div class="search-no-results">Could not load search index.</div>';
      });
  }

  function renderResults(query, data) {
    if (!query) {
      searchResultsEl.innerHTML = '';
      return;
    }
    var q = query.toLowerCase();
    var matches = data.filter(function (item) {
      return item.title.toLowerCase().includes(q) ||
             item.content.toLowerCase().includes(q);
    });
    // Title matches first; sort is stable, so index order holds within each group
    matches.sort(function (a, b) {
      return b.title.toLowerCase().includes(q) - a.title.toLowerCase().includes(q);
    });

    if (matches.length === 0) {
      searchResultsEl.innerHTML = '<div class="search-no-results">No results for "' + escapeHtml(query) + '"</div>';
      return;
    }

    searchResultsEl.innerHTML = matches.map(function (item) {
      return '<a href="' + item.url + '" class="search-result-item">' +
        '<div class="search-result-title">' + escapeHtml(item.title) + '</div>' +
        '<div class="search-result-snippet">' + snippetFor(item.content, q) + '</div>' +
        '</a>';
    }).join('');
  }

  if (searchInputEl) {
    var debounceTimer;
    searchInputEl.addEventListener('input', function () {
      var query = this.value.trim();
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        loadSearchData(function (data) {
          renderResults(query, data);
        });
      }, 150);
    });
  }

})();


// =============================================================
// Hero slideshow — crossfading page hero (markup in _layouts/default.html).
// Autoplays, so WCAG 2.2.2 applies: a pause button is always shown,
// hover and keyboard focus hold the current slide, and reduced-motion
// visitors start paused.
// =============================================================

(function () {
  'use strict';

  var root = document.querySelector('[data-hero-slideshow]');
  if (!root) return;

  var slides = root.querySelectorAll('.hero-slide');
  var dots = root.querySelectorAll('.hero-dot');
  var toggle = root.querySelector('.hero-toggle');
  if (slides.length < 2) return;

  var INTERVAL = 6000;
  var current = 0;
  var timer = null;
  var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var held = false;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === current;
      slide.classList.toggle('is-active', active);
      if (active) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function schedule() {
    clearInterval(timer);
    timer = null;
    if (paused || held || document.hidden) return;
    timer = setInterval(function () { show(current + 1); }, INTERVAL);
  }

  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    toggle.innerHTML = '<i class="fa-solid ' + (paused ? 'fa-play' : 'fa-pause') + '" aria-hidden="true"></i>';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      paused = !paused;
      syncToggle();
      schedule();
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      show(i);
      schedule();
    });
  });

  function hold(on) { held = on; schedule(); }
  root.addEventListener('mouseenter', function () { hold(true); });
  root.addEventListener('mouseleave', function () { hold(false); });
  root.addEventListener('focusin', function () { hold(true); });
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) hold(false);
  });
  document.addEventListener('visibilitychange', schedule);

  syncToggle();
  schedule();
})();

// =============================================================
// Lab news carousel — scroll-snap track with dot indicators.
// Manually driven (swipe / dots / keyboard) — no autoplay, so
// WCAG 2.2.2 (pause for automatically-moving content) does not apply.
// =============================================================

(function () {
  'use strict';

  var root = document.querySelector('[data-labnews-carousel]');
  if (!root) return;

  var track = root.querySelector('.labnews-track');
  var slides = root.querySelectorAll('.labnews-slide');
  var dots = root.querySelectorAll('.labnews-dot');
  if (!track || slides.length < 2) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 0;

  function setActiveDot() {
    dots.forEach(function (dot, i) {
      if (i === current) {
        dot.classList.add('is-active');
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.classList.remove('is-active');
        dot.removeAttribute('aria-current');
      }
    });
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.scrollTo({
      left: slides[current].offsetLeft - slides[0].offsetLeft,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
    setActiveDot();
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      goTo(i);
    });
  });

  // Keep the dots honest when the visitor swipes or scrolls the track directly.
  var scrollTimer;
  track.addEventListener('scroll', function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      var nearest = 0;
      var smallest = Infinity;
      slides.forEach(function (slide, i) {
        var distance = Math.abs(slide.offsetLeft - slides[0].offsetLeft - track.scrollLeft);
        if (distance < smallest) { smallest = distance; nearest = i; }
      });
      current = nearest;
      setActiveDot();
    }, 100);
  });

  setActiveDot();
})();

// ----- Clamped descriptions: 3 lines + a Show more toggle -----
// Used by the Videos, Research and Projects cards. Markup contract and the
// clamp styles live in _sass/components/_clamp.scss.

(function () {
  'use strict';

  var blocks = document.querySelectorAll('[data-clamp]');
  if (!blocks.length) return;

  var items = [];

  blocks.forEach(function (block) {
    var text = block.querySelector('.js-clamp-text');
    var btn = block.querySelector('.js-clamp-toggle');
    var label = block.querySelector('.js-clamp-label');
    if (!text || !btn || !label) return;

    items.push({ text: text, btn: btn, label: label });

    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      text.classList.toggle('is-expanded', !expanded);
      label.textContent = expanded ? 'Show more' : 'Show less';
    });
  });

  // The button only earns its place when the clamp actually hides something,
  // and that depends on the column width — so re-check after resize too.
  // A -webkit-line-clamp element reports scrollHeight == clientHeight in Chromium,
  // so the usual overflow test is useless here: drop the clamp, measure, put it back.
  function syncToggles() {
    items.forEach(function (item) {
      if (item.btn.getAttribute('aria-expanded') === 'true') return;
      // A card hidden by a filter measures 0 — leave its button alone until it is
      // laid out again, rather than deciding it has nothing to show.
      if (!item.text.clientHeight) return;
      var clampedHeight = item.text.clientHeight;
      item.text.classList.add('is-expanded');
      var fullHeight = item.text.scrollHeight;
      item.text.classList.remove('is-expanded');
      item.btn.hidden = fullHeight <= clampedHeight + 1;
    });
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncToggles, 150);
  });

  syncToggles();
  // Web fonts can land after first layout and change how much text fits.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncToggles);
  }
})();

// ---------------------------------------------------------------
// Research-card videos (converted from GIFs, see card_media.html) carry no
// autoplay attribute so offscreen ones are not downloaded. Play each one only
// while it is in (or near) the viewport and pause it when it leaves. Visitors
// who ask for less motion get the poster frame plus native controls instead.
// ---------------------------------------------------------------
(function () {
  var videos = document.querySelectorAll('video[data-inview-play]');
  if (!videos.length) return;

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    videos.forEach(function (v) { v.controls = true; });
    return;
  }

  function play(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  if (!('IntersectionObserver' in window)) {
    videos.forEach(play);
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) play(e.target);
      else e.target.pause();
    });
  }, { rootMargin: '200px 0px' });
  videos.forEach(function (v) { io.observe(v); });
})();

// ---------------------------------------------------------------
// Horizontally scrollable tables (wide tables in posts) must be reachable by
// keyboard to be scrolled: make only the ones that actually overflow focusable.
// ---------------------------------------------------------------
(function () {
  document.querySelectorAll('.post-body table').forEach(function (t) {
    if (t.scrollWidth > t.clientWidth + 1) {
      t.setAttribute('tabindex', '0');
      t.setAttribute('role', 'region');
      t.setAttribute('aria-label', 'Scrollable table');
    }
  });
})();
