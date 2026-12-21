(function () {
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var themeBtn = document.getElementById('themeBtn');
  function syncTheme() {
    if (!themeBtn) return;
    var dark = root.dataset.theme !== 'light';
    themeBtn.textContent = dark ? '☼' : '☾';
    themeBtn.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  if (themeBtn) {
    syncTheme();
    themeBtn.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      syncTheme();
      applyAccent(currentAccentHue, currentAccentSat, false);
    });
  }

  var menuBtn = document.getElementById('menuBtn');
  var smobile = document.getElementById('smobile');
  function closeMenu() {
    if (!smobile || !menuBtn) return;
    smobile.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }
  if (menuBtn && smobile) {
    menuBtn.addEventListener('click', function () {
      var open = smobile.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    $$('a', smobile).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) {
      if (smobile.classList.contains('open') && !e.target.closest('#smobile') && !e.target.closest('#menuBtn')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  var accentBtn = document.getElementById('accentBtn');
  var accentPop = document.getElementById('accentPop');
  var accentHue = document.getElementById('accentHue');
  var accentSwatch = document.getElementById('accentSwatch');
  var accentPresets = document.getElementById('accentPresets');
  var currentAccentHue = 26;
  var currentAccentSat = 92;

  function accentColors(h, s, light) {
    h = ((parseFloat(h) % 360) + 360) % 360;
    s = Math.min(100, Math.max(0, parseFloat(s)));
    var h2 = (h - 12 + 360) % 360, h3 = (h + 58) % 360;
    if (light) {
      return {
        acc: 'hsl(' + h + ' ' + Math.round(s * .8) + '% 40%)',
        acc2: 'hsl(' + h2 + ' ' + Math.round(s * .75) + '% 38%)',
        sky: 'hsl(' + h3 + ' ' + Math.min(100, s + 4) + '% 55%)'
      };
    }
    return {
      acc: 'hsl(' + h + ' ' + s + '% 64%)',
      acc2: 'hsl(' + h2 + ' ' + Math.max(30, s - 6) + '% 58%)',
      sky: 'hsl(' + h3 + ' ' + Math.min(100, s + 4) + '% 65%)'
    };
  }

  function applyAccent(h, s, persist) {
    currentAccentHue = parseFloat(h);
    currentAccentSat = parseFloat(s);
    var dark = root.dataset.theme !== 'light';
    var d = accentColors(h, s, false), l = accentColors(h, s, true);
    root.dataset.accent = 'custom';
    root.style.setProperty('--custom-acc', d.acc);
    root.style.setProperty('--custom-acc2', d.acc2);
    root.style.setProperty('--custom-sky', d.sky);
    root.style.setProperty('--custom-acc-light', l.acc);
    root.style.setProperty('--custom-acc2-light', l.acc2);
    root.style.setProperty('--custom-sky-light', l.sky);
    root.style.setProperty('--a1', dark ? d.acc : l.acc);
    root.style.setProperty('--a2', dark ? d.acc2 : l.acc2);
    root.style.setProperty('--sky', dark ? d.sky : l.sky);
    if (accentHue) accentHue.value = h;
    if (accentSwatch) accentSwatch.style.background = 'linear-gradient(135deg,' + (dark ? d.acc : l.acc) + ',' + (dark ? d.acc2 : l.acc2) + ')';
    if (persist) {
      try { localStorage.setItem('accent-hue', h); localStorage.setItem('accent-sat', s); } catch (e) {}
    }
  }

  if (accentBtn && accentPop) {
    accentBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = accentPop.hidden;
      accentPop.hidden = !open;
      accentBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!accentPop.hidden && !e.target.closest('#accentPicker')) {
        accentPop.hidden = true;
        accentBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !accentPop.hidden) {
        accentPop.hidden = true;
        accentBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  if (accentHue) {
    accentHue.addEventListener('input', function () {
      applyAccent(accentHue.value, currentAccentSat, true);
    });
  }
  if (accentPresets) {
    $$('button', accentPresets).forEach(function (b) {
      var h = parseFloat(b.dataset.hue), s = parseFloat(b.dataset.sat);
      var c = accentColors(h, s, false);
      b.style.background = 'linear-gradient(135deg,' + c.acc + ',' + c.acc2 + ')';
      b.addEventListener('click', function () { applyAccent(h, s, true); });
    });
  }

  var storedHue = parseFloat(localStorage.getItem('accent-hue'));
  var storedSat = parseFloat(localStorage.getItem('accent-sat'));
  if (isNaN(storedHue)) storedHue = 26;
  if (isNaN(storedSat)) storedSat = 92;
  applyAccent(storedHue, storedSat, false);

  function tick() {
    var now = new Date();
    var h = now.getHours();
    var key = h >= 6 && h < 12 ? 'greeting.morning' : (h >= 12 && h < 20 ? 'greeting.afternoon' : 'greeting.evening');
    var fallback = h >= 6 && h < 12 ? 'Buenos días' : (h >= 12 && h < 20 ? 'Buenas tardes' : 'Buenas noches');
    var greeting = (window.i18n && window.i18n.t) ? window.i18n.t(key) : fallback;
    var time = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    $$('[data-clock]').forEach(function (el) { el.textContent = time; });
    $$('[data-greeting]').forEach(function (el) { el.textContent = greeting; });
  }
  tick();
  setInterval(tick, 15000);

  function applyBlogFilter() {
    var q = $('#q');
    var grid = $('#postGrid');
    if (!grid) return;
    var term = q ? q.value.trim().toLowerCase() : '';
    var active = $('.chip[data-tag][aria-pressed="true"]');
    var tag = active ? active.dataset.tag : 'todos';
    var visible = 0;
    $$('.post-card', grid).forEach(function (card) {
      var tags = (card.dataset.tag || '').split(' ');
      var okTag = tag === 'todos' || tags.indexOf(tag) !== -1;
      var okText = !term || (card.dataset.search || '').indexOf(term) !== -1;
      card.hidden = !(okTag && okText);
      if (!card.hidden) visible++;
    });
    var empty = $('#emptyState');
    if (empty) empty.hidden = visible > 0;
  }

  function setActiveTag(tag) {
    if (!tagChips) return false;
    var found = false;
    $$('.chip[data-tag]', tagChips).forEach(function (x) {
      var on = x.dataset.tag === tag;
      x.setAttribute('aria-pressed', String(on));
      if (on) found = true;
    });
    return found;
  }

  var qInput = $('#q');
  if (qInput) qInput.addEventListener('input', applyBlogFilter);
  var tagChips = $('#tagChips');
  if (tagChips) {
    tagChips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]');
      if (!b) return;
      setActiveTag(b.dataset.tag);
      applyBlogFilter();
      if (history.replaceState) {
        var url = new URL(location.href);
        if (b.dataset.tag === 'todos') url.searchParams.delete('tag');
        else url.searchParams.set('tag', b.dataset.tag);
        history.replaceState({}, '', url);
      }
    });
    var initialTag = new URLSearchParams(location.search).get('tag');
    if (initialTag && setActiveTag(initialTag)) applyBlogFilter();
  }

  var blogView = $('#blogView');
  var blogGrid = $('#postGrid');
  var defaultCols = blogView ? (blogView.dataset.defaultCols || '3') : '3';
  var defaultBadges = blogView ? (blogView.dataset.defaultBadges || '3') : '3';
  if (['1', '2', '3', '4'].indexOf(defaultCols) === -1) defaultCols = '3';
  if (defaultBadges !== 'all' && ['2', '3', '4'].indexOf(defaultBadges) === -1) defaultBadges = '3';

  function setBlogCols(cols) {
    if (!blogGrid) return;
    if (['1', '2', '3', '4'].indexOf(cols) === -1) cols = defaultCols;
    blogGrid.classList.remove('cols-1', 'cols-2', 'cols-3', 'cols-4');
    blogGrid.classList.add('cols-' + cols);
    $$('#blogCols [data-cols]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cols === cols));
    });
    applyBadgeLimit(currentBadgeLimit);
  }

  var currentBadgeLimit = defaultBadges;

  function applyBadgeLimit(limit) {
    if (limit !== 'all' && ['2', '3', '4'].indexOf(limit) === -1) limit = defaultBadges;
    currentBadgeLimit = limit;
    var max = limit === 'all' ? Infinity : parseInt(limit, 10);
    if (blogGrid && blogGrid.classList.contains('cols-4')) max = Math.min(max, 2);
    $$('.post-tags').forEach(function (wrap) {
      var tags = $$('.tag', wrap).filter(function (t) { return !t.classList.contains('tag-more'); });
      tags.forEach(function (t, i) { t.hidden = i >= max; });
      var more = wrap.querySelector('.tag-more');
      var extra = tags.length - max;
      if (extra > 0) {
        if (!more) {
          more = document.createElement('span');
          more.className = 'tag tag-more';
          wrap.appendChild(more);
        }
        more.textContent = '+' + extra;
        more.hidden = false;
      } else if (more) {
        more.hidden = true;
      }
    });
    $$('#blogBadges [data-badges]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.badges === limit));
    });
  }

  function applyBlogView() {
    setBlogCols(localStorage.getItem('blog-cols') || defaultCols);
    applyBadgeLimit(localStorage.getItem('blog-badges') || defaultBadges);
  }

  var blogCols = $('#blogCols');
  if (blogCols) {
    blogCols.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cols]');
      if (!b) return;
      localStorage.setItem('blog-cols', b.dataset.cols);
      setBlogCols(b.dataset.cols);
    });
  }

  var blogBadges = $('#blogBadges');
  if (blogBadges) {
    blogBadges.addEventListener('click', function (e) {
      var b = e.target.closest('[data-badges]');
      if (!b) return;
      localStorage.setItem('blog-badges', b.dataset.badges);
      applyBadgeLimit(b.dataset.badges);
    });
  }

  if (blogView) applyBlogView();

  var pubSubtitle = $('#pubSubtitle');
  var currentPubType = 'todos';
  var pubDescKeys = { todos: 'pub.sub_all', paper: 'pub.papers_desc', preprint: 'pub.preprints_desc', work: 'pub.works_desc', other: 'pub.other_desc' };
  function updatePubSubtitle(type) {
    currentPubType = type || 'todos';
    if (!pubSubtitle) return;
    var key = pubDescKeys[currentPubType] || pubDescKeys.todos;
    pubSubtitle.setAttribute('data-i18n', key);
    if (window.i18n && window.i18n.t) pubSubtitle.textContent = window.i18n.t(key);
  }
  document.addEventListener('i18n:changed', function () { updatePubSubtitle(currentPubType); });
  if (pubSubtitle) updatePubSubtitle('todos');

  var pubChips = $('#pubChips');
  if (pubChips) {
    pubChips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ptype]');
      if (!b) return;
      var type = b.dataset.ptype;
      $$('.chip', pubChips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.paper-card').forEach(function (card) {
        card.hidden = !(type === 'todos' || card.dataset.type === type);
      });
      $$('.year-label').forEach(function (label) {
        var year = label.dataset.year;
        var any = $$('.paper-card').some(function (card) {
          return !card.hidden && card.dataset.year === year;
        });
        label.hidden = !any;
      });
      var count = $('#pubCount');
      if (count) count.textContent = $$('.paper-card').filter(function (c) { return !c.hidden; }).length + ' documentos';
      updatePubSubtitle(type);
    });
  }

  $$('.paper-card .paper-venue').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.paper-card');
      var details = card ? card.querySelector('details.abstract') : null;
      if (!details) return;
      details.open = !details.open;
      btn.setAttribute('aria-expanded', String(details.open));
    });
  });

  var projChips = $('#projChips');
  if (projChips) {
    projChips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ptag]');
      if (!b) return;
      var tag = b.dataset.ptag;
      $$('.chip', projChips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.project-card').forEach(function (card) {
        var tags = (card.dataset.tags || '').split(' ');
        card.hidden = !(tag === 'todos' || tags.indexOf(tag) !== -1);
      });
    });
  }

  function copy(text, btn) {
    var done = function () {
      var old = btn.textContent;
      var copied = (window.i18n && window.i18n.t) ? window.i18n.t('common.copied') : 'Copiado';
      btn.textContent = copied;
      btn.classList.add('copied');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  $$('.copy-bib').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = '@article{' + btn.dataset.bib + ',\n  title={' + btn.dataset.title + '},\n  author={Garnung, Alejandro},\n  journal={' + btn.dataset.venue + '},\n  year={' + btn.dataset.year + '}\n}';
      copy(text, btn);
    });
  });

  var body = $('#articleBody');
  var toc = $('#toc');
  var articleEl = $('.article');
  var tocSide = $('#tocSide');

  function applyTocSide() {
    var side = localStorage.getItem('toc-side') || 'right';
    if (articleEl) articleEl.classList.toggle('toc-left', side === 'left');
    if (tocSide) {
      tocSide.setAttribute('aria-pressed', String(side === 'left'));
      tocSide.title = side === 'left' ? 'Mover índice a la derecha' : 'Mover índice a la izquierda';
    }
  }

  if (tocSide && articleEl) {
    applyTocSide();
    tocSide.addEventListener('click', function () {
      var side = articleEl.classList.contains('toc-left') ? 'right' : 'left';
      localStorage.setItem('toc-side', side);
      applyTocSide();
    });
  }

  if (body && toc) {
    var heads = $$('h2[id], h3[id]', body);
    heads.forEach(function (h) {
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.tagName === 'H3') a.className = 'toc-sub';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      toc.appendChild(a);
    });
    var links = $$('a', toc);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id); });
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }

  $$('.prose pre').forEach(function (pre) {
    if (pre.querySelector('.code-copy')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = 'copiar';
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code');
      copy(code ? code.innerText : pre.innerText, btn);
    });
    pre.appendChild(btn);
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
  setTimeout(function () {
    $$('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
    });
  }, 120);

  var progress = document.getElementById('progress');
  if (progress) {
    addEventListener('scroll', function () {
      var h = document.documentElement;
      progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    }, { passive: true });
  }

  var sky = document.getElementById('sky');
  var spot = document.getElementById('spot');
  if ((sky || spot) && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', function (e) {
      var dx = (e.clientX / innerWidth - .5), dy = (e.clientY / innerHeight - .5);
      if (spot) {
        spot.style.setProperty('--mx', e.clientX + 'px');
        spot.style.setProperty('--my', e.clientY + 'px');
      }
      if (sky) {
        $$('.blob', sky).forEach(function (b, i) {
          b.style.translate = (dx * (i + 1) * 18) + 'px ' + (dy * (i + 1) * 14) + 'px';
        });
      }
    }, { passive: true });
  }

  if (location.hash && location.hash.length > 1 && body) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  var landingProjects = document.getElementById('landingProjects');
  var landingProjectsData = document.getElementById('landingProjectsData');
  var landingProjectsRefresh = document.getElementById('refreshProjects');
  var landingProjectsPool = null;

  function renderLandingProjects() {
    if (!landingProjects || !landingProjectsPool || !landingProjectsPool.length) return;
    var projects = landingProjectsPool.slice();
    for (var i = projects.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = projects[i]; projects[i] = projects[j]; projects[j] = tmp;
    }
    landingProjects.textContent = '';
    projects.slice(0, 4).forEach(function (p) {
      var a = document.createElement('a');
      a.className = 'card reveal in';
      a.href = p.url || '#';
      a.target = '_blank';
      a.rel = 'noopener';
      var arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = '↗';
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = p.tool || 'proyecto';
      var h3 = document.createElement('h3');
      h3.textContent = p.name || '';
      var desc = document.createElement('p');
      desc.textContent = p.description || '';
      a.appendChild(arrow);
      a.appendChild(tag);
      a.appendChild(h3);
      a.appendChild(desc);
      landingProjects.appendChild(a);
    });
  }

  if (landingProjects && landingProjectsData) {
    try {
      var parsedProjects = JSON.parse(landingProjectsData.textContent);
      if (Array.isArray(parsedProjects) && parsedProjects.length) {
        landingProjectsPool = parsedProjects;
        renderLandingProjects();
      }
    } catch (e) {}
  }

  if (landingProjectsRefresh) {
    landingProjectsRefresh.addEventListener('click', function () {
      renderLandingProjects();
    });
  }

  function tagLabel(name) {
    var dict = {
      'c++': { en: 'C++', es: 'C++' },
      'programming': { en: 'programming', es: 'programación' },
      'image processing': { en: 'image processing', es: 'procesamiento de imágenes' },
      'math': { en: 'math', es: 'matemáticas' },
      'geometry': { en: 'geometry', es: 'geometría' },
      'machine learning': { en: 'machine learning', es: 'aprendizaje automático' },
      'divulgation': { en: 'divulgation', es: 'divulgación' },
      'linux': { en: 'Linux', es: 'Linux' },
      'electronics': { en: 'electronics', es: 'electrónica' },
      'iot': { en: 'IoT', es: 'IoT' },
      'computer science': { en: 'computer science', es: 'ciencias de la computación' },
      'informatics': { en: 'informatics', es: 'informática' },
      'computer vision': { en: 'computer vision', es: 'visión por computador' },
      'physics': { en: 'physics', es: 'física' },
      'optics': { en: 'optics', es: 'óptica' },
      'misc': { en: 'misc', es: 'varios' },
      'thermodynamics': { en: 'thermodynamics', es: 'termodinámica' },
      'deep learning': { en: 'deep learning', es: 'aprendizaje profundo' },
      'engineering': { en: 'engineering', es: 'ingeniería' },
      'ai': { en: 'AI', es: 'IA' },
      'philosophy': { en: 'philosophy', es: 'filosofía' },
      'denoising': { en: 'denoising', es: 'eliminación de ruido' }
    };
    var key = String(name || '').toLowerCase();
    var lang = (window.i18n && window.i18n.getLang) ? window.i18n.getLang() : 'es';
    var entry = dict[key];
    return entry ? (entry[lang] || entry.en || name) : name;
  }
  function applyTagTranslations() {
    $$('[data-tag-name]').forEach(function (el) {
      el.textContent = tagLabel(el.dataset.tagName);
    });
  }
  document.addEventListener('i18n:changed', applyTagTranslations);
  applyTagTranslations();
})();
