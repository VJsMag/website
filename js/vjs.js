/* VJs Mag: masthead menu, in-page jumps, story lists, topics, search and forms.
   Everything here enhances server-rendered HTML; pages stay readable without it. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var cap = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };

  /* ---------- Masthead menu (below 900px) ---------- */
  function initMenu() {
    var header = $('[data-menu]');
    var btn = $('[data-menu-btn]');
    var panel = $('#mobile-menu');
    if (!header || !btn || !panel) return;
    function setOpen(open, returnFocus) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
      if (open) {
        var first = $('a', panel);
        if (first) first.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    }
    panel.hidden = true;
    document.documentElement.classList.add("menu-ready");
    btn.hidden = false;
    btn.addEventListener('click', function () { setOpen(panel.hidden, true); });
    header.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false, true);
      }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) {
      if (m.matches && !panel.hidden) setOpen(false, false);
    });
  }

  /* ---------- In-page jumps: land on the visible target, focus it, no sticky overlay ---------- */
  function findTarget(id) {
    var el = document.getElementById(id) || document.querySelector('a[name="' + id.replace(/["\\]/g, '') + '"]');
    // A folded step's anchor sits just under its summary: land on the step itself.
    var host = el && el.parentElement;
    if (host && host.previousElementSibling && host.previousElementSibling.tagName === 'SUMMARY') return host.parentElement;
    return el;
  }
  function openAround(el) {
    for (var d = el && el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
    return el;
  }

  /* ---------- Publishing reference: fold each numbered section into a step ---------- */
  function initFold() {
    var art = $('[data-fold]');
    if (!art) return;
    var cur = null;
    Array.prototype.slice.call(art.children).forEach(function (node) {
      var a = node.tagName === 'P' && node.children.length === 1 && !node.textContent.trim() && node.firstElementChild.getAttribute('name');
      if (a && /^\d+$/.test(a)) {
        cur = document.createElement('details');
        cur.id = 'step-' + a;
        node.before(cur);
        var sum = document.createElement('summary');
        sum.innerHTML = '<span class="label c">' + (a.length < 2 ? '0' + a : a) + '</span>';
        cur.appendChild(sum);
        cur.appendChild(node);
        return;
      }
      if (node.tagName === 'HR') { node.remove(); return; }
      if (!cur) return;
      var summary = cur.firstElementChild;
      if (summary.children.length === 1 && node.tagName === 'H2') {
        node.style.cssText = 'font: inherit; color: inherit; margin: 0';
        summary.appendChild(node);
        return;
      }
      cur.appendChild(node);
    });
    var tools = document.createElement('p');
    tools.className = 'row-wrap steps-tools';
    tools.innerHTML = '<span class="meta">Open only the step you need.</span><button type="button" class="btn ghost" data-open-all>Open all steps</button>';
    var first = $('details', art);
    if (first) first.before(tools);
    var btn = $('[data-open-all]', tools);
    btn.addEventListener('click', function () {
      var all = $$('details', art);
      var open = !all.every(function (d) { return d.open; });
      all.forEach(function (d) { d.open = open; });
      btn.textContent = open ? 'Close all steps' : 'Open all steps';
    });
    if (location.hash) {
      var t = openAround(findTarget(decodeURIComponent(location.hash.slice(1))));
      if (t) setTimeout(function () { window.scrollTo(0, Math.max(0, t.getBoundingClientRect().top + window.pageYOffset - 16)); }, 0);
    }
  }

  function initJumps() {
    var main = $('#main-content');
    if (!main) return;
    main.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      if (!id) return;
      var ids = id === 'slate' ? ['slate', 'slate-d'] : [id];
      var el = ids.map(findTarget).map(openAround)
        .filter(function (x) { return x && x.offsetParent !== null; })[0];
      if (!el) return;
      e.preventDefault();
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 16));
      el.focus({ preventScroll: true });
      if (history.replaceState) history.replaceState(history.state, '', '#' + id);
    });
  }

  /* ---------- Story index ---------- */
  var indexPromise = null;
  function loadIndex(url) {
    if (!indexPromise) {
      indexPromise = fetch(url, { headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error('index'); return r.json(); });
    }
    return indexPromise;
  }

  function wordMatcher(q) {
    var words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var res = words.map(function (w) {
      return new RegExp('(^|[^\\p{L}\\p{N}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'iu');
    });
    return function (s) {
      var text = s.t + ' ' + s.d + ' ' + s.g.join(' ') + ' ' + s.l;
      return res.every(function (re) { return re.test(text); });
    };
  }

  var CLS = { retro: 'label a', event: 'label m', guide: 'label c', feature: 'label c', news: 'label' };
  var TYPES = [['all', 'All'], ['now', 'Guides, features and news'], ['retro', 'Retrospectives'], ['event', 'Events']];
  var SORTS = [['written', 'Newest written'], ['historical', 'Historical date']];
  var isType = function (s, k) {
    return k === 'all' || (k === 'now' ? (s.y !== 'retro' && s.y !== 'event') : s.y === k);
  };

  function readState() {
    var p = new URLSearchParams(location.search);
    return {
      type: p.get('type') || 'all',
      sort: p.get('sort') === 'historical' ? 'historical' : 'written',
      page: parseInt(p.get('page'), 10) || 0,
      topic: (p.get('topic') || p.get('tag') || '').trim().toLowerCase(),
      q: p.get('q') || ''
    };
  }

  function StoryList(el) {
    this.el = el;
    this.base = el.getAttribute('data-base');
    this.paged = el.getAttribute('data-paged');
    this.author = el.getAttribute('data-author') || '';
    this.showTypes = el.getAttribute('data-types') === 'true';
    this.per = 12;
    this.topic = '';
    this.query = '';
    this.stories = null;
    var st = readState();
    this.type = TYPES.some(function (t) { return t[0] === st.type; }) ? st.type : 'all';
    this.sort = st.sort;
    this.page = st.page || parseInt(el.getAttribute('data-page'), 10) || 1;
    this.sum = $('[data-sum]', el);
  }
  StoryList.prototype.ready = function () {
    var self = this;
    return loadIndex(this.el.getAttribute('data-index')).then(function (data) {
      self.stories = data;
      return self;
    });
  };
  StoryList.prototype.url = function () {
    var p = new URLSearchParams(location.search);
    p.delete('page'); p.delete('type'); p.delete('sort'); p.delete('tag');
    var path = this.base;
    if (this.paged) {
      if (this.page > 1) path = this.paged + this.page + '/';
    } else if (this.page > 1) {
      p.set('page', this.page);
    }
    if (this.type !== 'all') p.set('type', this.type);
    if (this.sort !== 'written') p.set('sort', this.sort);
    var qs = p.toString();
    return path + (qs ? '?' + qs : '');
  };
  StoryList.prototype.push = function () {
    var u = this.url();
    if (u !== location.pathname + location.search) history.pushState({ vj: true }, '', u);
  };
  StoryList.prototype.go = function (n) {
    this.page = n;
    this.push();
    this.render();
    if (this.sum) {
      this.sum.focus({ preventScroll: true });
      this.sum.scrollIntoView({ block: 'start' });
    }
  };
  StoryList.prototype.render = function () {
    if (!this.stories) return;
    var self = this;
    var match = this.query.trim() ? wordMatcher(this.query) : null;
    var base = this.stories.filter(function (s) {
      return (!self.topic || s.g.indexOf(self.topic) !== -1) &&
        (!self.author || s.a === self.author) && (!match || match(s));
    });
    var list = base.filter(function (s) { return isType(s, self.type); });
    var key = this.sort === 'written' ? 'w' : 'h';
    list.sort(function (a, b) { return b[key].localeCompare(a[key]) || b.h.localeCompare(a.h); });
    var total = list.length;
    var pages = Math.max(1, Math.ceil(total / this.per));
    if (this.page > pages) this.page = pages;
    var from = (this.page - 1) * this.per;
    var shown = list.slice(from, from + this.per);
    var order = this.sort === 'written' ? 'newest written first' : 'by historical date';

    if (this.sum) {
      this.sum.textContent = total
        ? 'Showing ' + (from + 1) + '–' + (from + shown.length) + ' of ' + total + (total === 1 ? ' story' : ' stories') +
          ', ' + order + (pages > 1 ? ' · page ' + this.page + ' of ' + pages : '')
        : '0 stories';
    }

    var sorts = $('[data-sorts]', this.el);
    if (sorts) {
      sorts.hidden = total < 2;
      sorts.innerHTML = SORTS.map(function (o) {
        return '<button type="button" class="chip chip--s" data-sort="' + o[0] + '" aria-pressed="' + (self.sort === o[0]) + '">' + o[1] + '</button>';
      }).join('');
    }

    var types = $('[data-typechips]', this.el);
    if (types) {
      var chips = TYPES.map(function (t) {
        var n = base.filter(function (s) { return isType(s, t[0]); }).length;
        if (!n && t[0] !== self.type) return '';
        return '<button type="button" class="chip" data-type="' + t[0] + '" aria-pressed="' + (self.type === t[0]) + '">' +
          t[1] + ' <span class="n">' + n + '</span></button>';
      }).join('');
      types.innerHTML = chips;
      types.hidden = !this.showTypes || base.length === 0;
    }

    var old = $('[data-empty-box]', this.el);
    if (old) old.remove();
    if (!total) {
      var q = this.query.trim();
      var box = document.createElement('div');
      box.className = 'box stack';
      box.setAttribute('role', 'status');
      box.setAttribute('data-empty-box', '');
      box.style.maxWidth = '760px';
      var title = q ? 'No stories match “' + esc(q) + '”' : 'No stories here yet';
      var body = q ? 'Check the spelling, try a shorter word such as an artist, tool or festival name, or browse by topic.'
        : (this.author ? esc(this.el.getAttribute('data-empty') || 'This writer has not published a story yet.') : 'Nothing is filed under this view yet.');
      box.innerHTML = '<p class="h-s">' + title + '</p><p class="muted">' + body + '</p>' +
        '<div class="row-wrap"><a class="btn ghost" href="/tags/">Browse topics</a><a class="btn ghost" href="/latest/">See the latest stories</a></div>';
      $('[data-items]', this.el).before(box);
    }

    $('[data-items]', this.el).innerHTML = shown.map(function (s) {
      var dates = s.dt.map(function (x) {
        var v = String(x[1]);
        var cut = v.indexOf(' · ');
        var strong = cut === -1 ? v : v.slice(0, cut);
        var rest = cut === -1 ? '' : v.slice(cut);
        return '<span>' + esc(x[0]) + ' <b>' + esc(strong) + '</b>' + esc(rest) + '</span>';
      }).join('');
      return '<li class="sl-item"><span class="' + (CLS[s.y] || 'label') + '">' + esc(s.l) +
        '<span class="rt"> · ' + s.m + ' min read</span></span>' +
        '<h3><a href="' + esc(s.u) + '">' + esc(s.t) + '</a></h3>' +
        (s.d ? '<p class="d">' + esc(s.d) + '</p>' : '') +
        '<div class="dates">' + dates + '</div></li>';
    }).join('');

    var pager = $('[data-pager]', this.el);
    if (pages > 1) {
      if (!pager || pager.tagName !== 'NAV') {
        var nav = document.createElement('nav');
        nav.className = 'pager';
        nav.setAttribute('aria-label', 'Pages');
        nav.setAttribute('data-pager', '');
        if (pager) pager.replaceWith(nav); else this.el.appendChild(nav);
        pager = nav;
      }
      var html = '<button type="button" data-go="' + (this.page - 1) + '"' + (this.page === 1 ? ' disabled' : '') + '>Previous</button>';
      for (var i = 1; i <= pages; i++) {
        html += '<button type="button" data-go="' + i + '" aria-label="Page ' + i + '"' + (i === this.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
      }
      html += '<button type="button" data-go="' + (this.page + 1) + '"' + (this.page === pages ? ' disabled' : '') + '>Next</button>';
      pager.innerHTML = html;
    } else if (pager) {
      pager.remove();
    }
  };
  StoryList.prototype.bind = function () {
    var self = this;
    this.el.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !self.el.contains(b)) return;
      if (b.hasAttribute('data-go')) {
        self.go(parseInt(b.getAttribute('data-go'), 10));
      } else if (b.hasAttribute('data-sort')) {
        self.sort = b.getAttribute('data-sort'); self.page = 1; self.push(); self.render();
        var s = $('[data-sort="' + self.sort + '"]', self.el); if (s) s.focus();
      } else if (b.hasAttribute('data-type')) {
        self.type = b.getAttribute('data-type'); self.page = 1; self.push(); self.render();
        var t = $('[data-type="' + self.type + '"]', self.el); if (t) t.focus();
      }
    });
  };
  StoryList.prototype.fromUrl = function () {
    var st = readState();
    this.type = TYPES.some(function (t) { return t[0] === st.type; }) ? st.type : 'all';
    this.sort = st.sort;
    if (this.paged) {
      var m = location.pathname.match(/\/page\/(\d+)\/?$/);
      this.page = m ? parseInt(m[1], 10) : 1;
    } else {
      this.page = st.page || 1;
    }
  };

  var lists = [];
  function initLists() {
    $$('[data-story-list]').forEach(function (el) {
      var l = new StoryList(el);
      l.bind();
      lists.push(l);
      el.storyList = l;
      if (!el.hasAttribute('data-defer')) {
        l.ready().then(function () { l.render(); }).catch(function () { /* keep the server-rendered page */ });
      }
    });
  }

  /* ---------- Topics: one topic at a time ---------- */
  var topicsCtl = null;
  function initTopics() {
    var root = $('[data-topics]');
    if (!root) return;
    var url = root.getAttribute('data-topics-url');
    var known = $$('.t-chips [data-topic]', root).map(function (a) { return a.getAttribute('data-topic'); }).filter(Boolean);
    var select = $('#topic-select', root);
    var selWrap = $('.t-select', root);
    var listEl = $('[data-selected] [data-story-list]', root);
    var list = listEl.storyList;
    if (selWrap) selWrap.hidden = false;

    function show(topic, requested) {
      var valid = topic && known.indexOf(topic) !== -1;
      var unknown = !!requested && !valid;
      $('[data-unknown]', root).hidden = !unknown;
      if (unknown) $('[data-requested]', root).textContent = requested;
      $('[data-selected]', root).hidden = !valid;
      $('[data-overview]', root).hidden = valid;
      $$('.t-chips [data-topic]', root).forEach(function (a) {
        var on = valid ? a.getAttribute('data-topic') === topic : a.getAttribute('data-topic') === '';
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
      if (select) select.value = valid ? topic : '';
      if (valid) {
        $('[data-selected-name]', root).textContent = cap(topic);
        list.topic = topic;
        list.ready().then(function () { list.render(); });
      }
      return valid;
    }
    function pick(topic) {
      var target = topic ? url + '?topic=' + encodeURIComponent(topic) : url;
      history.pushState({ vj: true }, '', target);
      list.type = 'all'; list.sort = 'written'; list.page = 1;
      show(topic, topic);
    }
    root.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-topic], a[data-reset]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      pick(a.hasAttribute('data-reset') ? '' : a.getAttribute('data-topic'));
      if (a.hasAttribute('data-reset')) {
        var h = $('#all-h', root); h.setAttribute('tabindex', '-1'); h.focus();
      } else if (!a.closest('.t-chips')) {
        var n = $('[data-selected-name]', root); n.focus();
      }
    });
    if (select) select.addEventListener('change', function () { pick(select.value); });
    topicsCtl = function () {
      var st = readState();
      list.fromUrl();
      show(st.topic, st.topic);
    };
    topicsCtl();
  }

  /* ---------- Search ---------- */
  var searchCtl = null;
  function initSearch() {
    var root = $('[data-search]');
    if (!root) return;
    var input = $('#q', root);
    var list = $('[data-story-list]', root).storyList;
    var results = $('[data-results]', root);
    var none = $('[data-noquery]', root);
    var timer = null;
    $('[data-search-submit]', root).textContent = 'Clear';
    $('[data-search-submit]', root).type = 'button';

    function run(q, mode) {
      var has = !!q.trim();
      results.hidden = !has;
      none.hidden = has;
      list.query = q;
      if (mode) {
        list.page = 1; list.type = 'all';
        var target = location.pathname + (has ? '?q=' + encodeURIComponent(q.trim()) : '');
        history[mode === 'push' ? 'pushState' : 'replaceState']({ vj: true }, '', target);
      }
      if (has) list.ready().then(function () { list.render(); });
    }
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { run(input.value, 'replace'); }, 150);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; run('', 'replace'); }
    });
    $('[data-search-form]', root).addEventListener('submit', function (e) { e.preventDefault(); run(input.value, 'push'); });
    $('[data-search-submit]', root).addEventListener('click', function () { input.value = ''; run('', 'replace'); input.focus(); });
    $$('[data-suggest]', root).forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        input.value = a.getAttribute('data-suggest');
        run(input.value, 'push');
        input.focus();
      });
    });
    searchCtl = function () {
      var st = readState();
      input.value = st.q;
      list.fromUrl();
      run(st.q);
    };
    searchCtl();
  }

  window.addEventListener('popstate', function () {
    if (topicsCtl) topicsCtl();
    if (searchCtl) searchCtl();
    lists.forEach(function (l) {
      if (l.el.hasAttribute('data-defer')) return;
      l.fromUrl();
      l.render();
    });
  });

  /* ---------- Forms: accessible validation, then Formspree ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var URL_RE = /^https?:\/\/[^\s.]+\.[^\s]+$/i;
  var MESSAGES = {
    name: function (v) { return v ? '' : 'Enter your name.'; },
    email: function (v) { return !v ? 'Enter your email address so the editors can reply.' : (EMAIL.test(v) ? '' : 'Enter an email address like name@example.com.'); },
    link: function (v) { return !v ? 'Add a link to the work, programme or tool.' : (URL_RE.test(v) ? '' : 'Start the link with https:// — for example https://mutek.org.'); },
    text: function (v) { return v.length >= 20 ? '' : 'Tell us who is involved, what is happening and when, in at least 20 characters.'; },
    message: function (v) { return v ? '' : 'Write your message.'; }
  };

  function initForms() {
    $$('[data-form]').forEach(function (form) {
      var wrap = form.closest('[data-form-wrap]');
      var sum = $('[data-errsum]', wrap);
      var done = $('[data-done]', wrap);
      var neterr = $('[data-neterror]', wrap);
      var fields = $$('[data-check]', form);
      var tried = false;
      form.noValidate = true;

      fields.forEach(function (f) { f.setAttribute('data-hint', f.getAttribute('aria-describedby') || ''); });

      function check() {
        var errors = [];
        fields.forEach(function (f) {
          var msg = MESSAGES[f.getAttribute('data-check')](f.value.trim());
          var err = $('.err', f.closest('.field'));
          var hint = f.getAttribute('data-hint');
          if (msg) {
            errors.push({ field: f, msg: msg });
            err.textContent = msg;
            err.hidden = false;
            f.setAttribute('aria-invalid', 'true');
            f.setAttribute('aria-describedby', (hint ? hint + ' ' : '') + err.id);
          } else {
            err.hidden = true;
            err.textContent = '';
            f.setAttribute('aria-invalid', 'false');
            if (hint) f.setAttribute('aria-describedby', hint); else f.removeAttribute('aria-describedby');
          }
        });
        return errors;
      }
      function summarise(errors) {
        if (!errors.length) { sum.hidden = true; return; }
        $('[data-errcount]', sum).textContent = errors.length === 1 ? 'There is 1 problem' : 'There are ' + errors.length + ' problems';
        var ul = $('[data-errlist]', sum);
        ul.innerHTML = '';
        errors.forEach(function (x) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = '#' + x.field.id;
          a.textContent = x.msg;
          a.addEventListener('click', function (e) { e.preventDefault(); x.field.focus(); });
          li.appendChild(a);
          ul.appendChild(li);
        });
        sum.hidden = false;
      }

      fields.forEach(function (f) {
        f.addEventListener('input', function () { if (tried) summarise(check()); });
      });

      var kinds = $$('[data-kind]', form);
      function setKind() {
        var pitch = kinds.some(function (r) { return r.checked && r.getAttribute('data-kind') === 'pitch'; });
        var label = $('[data-text-label]', form), hint = $('[data-text-hint]', form);
        if (label) label.textContent = pitch ? 'Your pitch' : 'Story details';
        if (hint) hint.textContent = pitch ? 'Who is involved, what the reader will learn or see, when it happened, and which pictures you can supply.' : 'Who is involved, what is happening, and when.';
      }
      if (kinds.length) {
        if (new URLSearchParams(location.search).get('kind') === 'pitch') {
          kinds.forEach(function (r) { r.checked = r.getAttribute('data-kind') === 'pitch'; });
        }
        kinds.forEach(function (r) { r.addEventListener('change', setKind); });
        setKind();
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        tried = true;
        neterr.hidden = true;
        var errors = check();
        summarise(errors);
        if (errors.length) { sum.focus(); return; }
        var btn = $('button[type="submit"]', form);
        btn.disabled = true;
        fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error('send');
            var email = $('[type="email"]', form).value.trim();
            $('[data-done-email]', done).textContent = email;
            form.hidden = true;
            done.hidden = false;
            done.focus();
          })
          .catch(function () { neterr.hidden = false; neterr.scrollIntoView({ block: 'nearest' }); })
          .then(function () { btn.disabled = false; });
      });

      var again = $('[data-again]', done);
      if (again) again.addEventListener('click', function () {
        form.reset();
        tried = false;
        check();
        fields.forEach(function (f) { f.removeAttribute('aria-invalid'); $('.err', f.closest('.field')).hidden = true; });
        sum.hidden = true;
        done.hidden = true;
        form.hidden = false;
        setKind && kinds.length && setKind();
        fields[0].focus();
      });
    });
  }

  function start() {
    initMenu();
    initFold();
    initJumps();
    initLists();
    initTopics();
    initSearch();
    initForms();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
