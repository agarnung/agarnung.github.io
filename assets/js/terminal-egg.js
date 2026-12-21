(function () {
  if (window.__terminalEgg) return;
  if (new URLSearchParams(location.search).has('static')) document.documentElement.classList.add('egg-static');
  window.__terminalEgg = true;

  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&display=swap';
  document.head.appendChild(font);

  const overlay = document.createElement('div');
  overlay.id = 'eggOverlay';
  overlay.innerHTML = `
  <div class="egg-win" role="dialog" aria-modal="true" aria-label="Terminal de Alejandro">
    <div class="egg-bar">
      <div class="dots"><i></i><i></i><i></i></div>
      <div class="egg-title">alejandro@agarnung: ~ — zsh</div>
      <div class="egg-acc">
        <button type="button" data-egg="green">green</button>
        <button type="button" data-egg="amber">amber</button>
      </div>
      <button class="egg-close" type="button" aria-label="Cerrar terminal">✕</button>
    </div>
    <div class="egg-body" id="eggBody">
      <div class="egg-boot" id="eggBoot"></div>
      <div id="eggMain" hidden>
        <div class="egg-out" id="eggIntro"><span class="egg-prompt">➜ <span class="path">~</span> $</span> neofetch
<div class="egg-fetch"><pre class="egg-fetch-art">   +-----+
   | <span class="k">AG</span>  |
   +-----+</pre><pre class="egg-fetch-info"><span class="k">alejandro@agarnung</span>
-------------------
<span class="cmt">role</span>   computer vision &amp; AI engineer
<span class="cmt">focus</span>  3D metrology · point clouds · PDEs
<span class="cmt">phd</span>    noise filtering in point clouds
<span class="cmt">place</span>  Gijón, Asturias · ES
<span class="cmt">shell</span>  zsh · <span id="eggUptime">26 years</span></pre></div>

<span class="egg-prompt">➜ <span class="path">~</span> $</span> cat ~/about.txt
<span class="cmt"># ingeniero e investigador entre la industria y la academia</span>
Construyo sistemas de <span class="k">metrología 3D en tiempo real</span>, inspección dimensional y detección de defectos. Investigo <span class="k">filtrado de ruido en nubes de puntos</span> con EDPs, cálculo fraccionario y graph message passing.

<span class="cmt">Escribe <span class="k">help</span> para ver los comandos.</span></div>
        <div class="egg-out" id="eggOut" aria-live="polite"></div>
        <div class="egg-line">
          <span class="egg-prompt">[<span class="egg-clock">--:--</span>] ➜ <span class="path">~</span> $</span>
          <input class="egg-in" id="eggIn" autocomplete="off" spellcheck="false" aria-label="Comando">
        </div>
      </div>
    </div>
  </div>`;
  document.body.appendChild(overlay);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = 'eggTrigger';
  trigger.className = 'egg-trigger';
  trigger.title = "Terminal (Ctrl+Alt+Enter)";
  trigger.setAttribute('aria-label', 'Abrir terminal (Ctrl+Alt+Enter)');
  trigger.setAttribute('aria-keyshortcuts', 'Control+Alt+Enter');
  trigger.textContent = '>_';
  document.body.appendChild(trigger);

  const banner = document.createElement('div');
  banner.className = 'egg-banner';
  const bannerText = (window.i18n && window.i18n.t) ? window.i18n.t('terminal.banner_html') : 'Terminal · abre con <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd> o toca <b>&gt;_</b>';
  banner.innerHTML = '<span class="egg-banner-ico">&gt;_</span><span>' + bannerText + '</span><button type="button" class="egg-banner-close" aria-label="Ocultar aviso">✕</button>';
  document.body.appendChild(banner);

  const HINT_KEY = 'eggHintDismissed';
  function hintDismissed() { try { return sessionStorage.getItem(HINT_KEY) === '1'; } catch (e) { return false; } }
  function dismissHint() { try { sessionStorage.setItem(HINT_KEY, '1'); } catch (e) {} banner.classList.remove('show'); }

  const isLanding = location.pathname === '/' || /\/index\.html$/.test(location.pathname);
  if (isLanding && !hintDismissed()) {
    setTimeout(function () { if (!opened) banner.classList.add('show'); }, 1800);
    setTimeout(function () { banner.classList.remove('show'); }, 15000);
  }
  banner.addEventListener('click', function (e) {
    if (e.target.closest('.egg-banner-close')) { dismissHint(); return; }
    dismissHint();
    openEgg();
  });

  const win = overlay.querySelector('.egg-win');
  const bootEl = overlay.querySelector('#eggBoot');
  const mainEl = overlay.querySelector('#eggMain');
  const inEl = overlay.querySelector('#eggIn');
  const outEl = overlay.querySelector('#eggOut');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let opened = false;
  let booted = false;
  let previousOverflow = '';
  const history = [];
  let historyIndex = 0;

  const targets = {
    projects: 'https://agarnung.github.io/projects/',
    papers: 'https://agarnung.github.io/publications/',
    blog: 'https://agarnung.github.io/blog/',
    about: 'https://agarnung.github.io/about/',
    music: 'https://agarnung.github.io/music/',
    github: 'https://github.com/agarnung',
    linkedin: 'https://es.linkedin.com/in/agarnung/',
    medium: 'https://medium.com/@agarnung',
    soundcloud: 'https://soundcloud.com/alejandro-garnung',
    email: 'mailto:garnungalejandro@gmail.com'
  };

  const commandNames = [
    'help', 'whoami', 'about', 'ls', 'ls projects', 'ls papers',
    'papers', 'projects', 'contact', 'social', 'neofetch', 'open', 'theme',
    'accent', 'term', 'date', 'history', 'hint', 'clear', 'exit',
    'coffee', 'sudo', 'matrix'
  ];

  const projects = [
    '<div class="egg-ls"><a href="https://github.com/agarnung/awesome-3d-point-cloud-denoising">awesome-3d-point-cloud-denoising</a><span class="cmt">130★</span></div>',
    '<div class="egg-ls"><a href="https://github.com/agarnung/3D-scanner-simulator">3D-scanner-simulator</a><span class="cmt">browser</span></div>',
    '<div class="egg-ls"><a href="https://github.com/agarnung/threepde">threepde</a><span class="cmt">PDEs · 3D</span></div>',
    '<div class="egg-ls"><a href="https://github.com/agarnung/hydra-music-recorder">hydra-music-recorder</a><span class="cmt">audio</span></div>',
    '<div class="egg-ls"><a href="https://github.com/agarnung/image-inpainting-app">image-inpainting-app</a><span class="cmt">Qt/C++</span></div>',
    '<div class="egg-ls-foot"><span class="cmt">→ github.com/agarnung</span></div>'
  ].join('');

  const papers = [
    '<div class="egg-ls egg-ls-p"><span class="k">2026</span><a href="https://doi.org/10.3390/metrology6040070">Unraveling Noise in 3D Point Clouds</a><span class="cmt">Metrology</span></div>',
    '<div class="egg-ls egg-ls-p"><span class="k">2026</span><a href="https://arxiv.org/abs/2610.38530">Superderivative → Edge Operator</a><span class="cmt">arXiv</span></div>',
    '<div class="egg-ls egg-ls-p"><span class="k">2026</span><a href="https://arxiv.org/abs/2609.04502">Fractional-Order Motion Magnification</a><span class="cmt">arXiv</span></div>',
    '<div class="egg-ls egg-ls-p"><span class="k">2025</span><a href="https://doi.org/10.3390/s25113319">Speed Up Hampel Filter</a><span class="cmt">Sensors</span></div>',
    '<div class="egg-ls egg-ls-p"><span class="k">2024</span><a href="https://arxiv.org/abs/2412.11946">Physics Meets Pixels</a><span class="cmt">arXiv</span></div>'
  ].join('');

  const bootLines = [
    '<span class="ok">[ ok ]</span> mounting /dev/curiosity',
    '<span class="ok">[ ok ]</span> loading vision.pipe',
    '<span class="ok">[ ok ]</span> linking point-clouds',
    '<span class="ok">[ ok ]</span> starting research.daemon',
    '<span class="ok">[ ok ]</span> loading terminal.egg'
  ];

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function print(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    outEl.appendChild(d);
    const body = overlay.querySelector('#eggBody');
    body.scrollTop = body.scrollHeight;
  }

  function echo(text) {
    const d = document.createElement('div');
    const p = document.createElement('span');
    p.className = 'egg-prompt';
    p.innerHTML = '➜ <span class="path">~</span> $ ';
    const t = document.createElement('span');
    t.textContent = text;
    d.appendChild(p);
    d.appendChild(t);
    outEl.appendChild(d);
    const body = overlay.querySelector('#eggBody');
    body.scrollTop = body.scrollHeight;
  }

  function paletteButtons() {
    return Array.from(document.querySelectorAll('button[data-accent],button[data-p]'));
  }

  const commands = {
    help: function () {
      print('<span class="cmt">comandos disponibles:</span>\n' +
        '  <span class="k">whoami</span>          quién soy\n' +
        '  <span class="k">about</span>           bio rápida\n' +
        '  <span class="k">ls [projects]</span>   proyectos\n' +
        '  <span class="k">papers</span>          publicaciones\n' +
        '  <span class="k">contact</span>         cómo escribirme\n' +
        '  <span class="k">open &lt;destino&gt;</span>  abre projects, papers, blog…\n' +
        '  <span class="k">theme</span>           tema claro / oscuro de la página\n' +
        '  <span class="k">accent [color]</span>  paleta de la página\n' +
        '  <span class="k">term</span>            terminal verde / ámbar\n' +
        '  <span class="k">date</span>            fecha y hora\n' +
        '  <span class="k">history</span>         historial\n' +
        '  <span class="k">clear</span>           limpia la terminal\n' +
        '  <span class="k">exit</span>            cierra (o Esc)\n' +
        '\n  <span class="k">coffee</span> · <span class="k">sudo</span> · <span class="k">matrix</span>');
    },
    whoami: function () {
      print('Alejandro Garnung Menéndez\n' +
        '<span class="cmt">computer vision &amp; AI engineer · PhD candidate</span>\n\n' +
        'metrología 3D · inspección dimensional · defectos · nubes de puntos\n' +
        'EDPs · cálculo fraccionario · conformal prediction · edge AI\n' +
        '<span class="cmt">📍 Gijón, Asturias · ES</span>');
    },
    neofetch: function () {
      print('<div class="egg-fetch"><pre class="egg-fetch-art">   +-----+\n   | <span class="k">AG</span>  |\n   +-----+</pre><pre class="egg-fetch-info"><span class="k">alejandro@agarnung</span>\n-------------------\n<span class="cmt">role</span>   computer vision &amp; AI engineer\n<span class="cmt">focus</span>  3D metrology · point clouds · PDEs\n<span class="cmt">phd</span>    noise filtering in point clouds\n<span class="cmt">place</span>  Gijón, Asturias · ES\n<span class="cmt">shell</span>  zsh · ' + (new Date().getFullYear() - 2000) + ' years</pre></div>');
    },
    about: function () {
      print('Ingeniero e investigador <span class="k">entre la industria y la academia</span>.\n' +
        'Construyo metrología 3D en tiempo real, inspección dimensional y\ndetección de defectos; investigo filtrado de ruido en nubes de puntos\ncon EDPs, cálculo fraccionario y graph message passing.\n' +
        '<span class="cmt">→ /about · /blog · /publications</span>');
    },
    'ls projects': function () { print(projects); },
    ls: function (args) {
      if (args[0] === 'papers') commands.papers();
      else commands['ls projects']();
    },
    projects: function () { commands['ls projects'](); },
    papers: function () { print(papers); },
    contact: function () {
      print('email     <a href="mailto:garnungalejandro@gmail.com">garnungalejandro@gmail.com</a>\n' +
        'github    <a href="https://github.com/agarnung">github.com/agarnung</a>\n' +
        'linkedin  <a href="https://es.linkedin.com/in/agarnung/">in/agarnung</a>\n' +
        'medium    <a href="https://medium.com/@agarnung">medium.com/@agarnung</a>\n' +
        'soundcloud <a href="https://soundcloud.com/alejandro-garnung">soundcloud.com/alejandro-garnung</a>');
    },
    social: function () { commands.contact(); },
    open: function (args) {
      if (!args[0]) {
        print('<span class="cmt">destinos:</span> ' + Object.keys(targets).join(', ') + '\n' +
          '<span class="cmt">ejemplo:</span> <span class="k">open projects</span>');
        return;
      }
      const key = args[0].toLowerCase();
      if (!targets[key]) {
        print('<span class="warn">destino desconocido:</span> ' + esc(args[0]) + '\n\n' +
          '<span class="cmt">prueba:</span> ' + Object.keys(targets).join(', '));
        return;
      }
      window.open(targets[key], '_blank', 'noopener');
      print('<span class="cmt">abriendo</span> <span class="k">' + key + '</span> <span class="cmt">↗</span>');
    },
    theme: function () {
      const btn = document.getElementById('theme');
      if (!btn) {
        print('<span class="warn">esta página no tiene tema claro/oscuro.</span>\n' +
          '<span class="cmt">pero puedes cambiar la paleta con</span> <span class="k">accent</span>.');
        return;
      }
      btn.click();
      print('<span class="cmt">tema →</span> <span class="k">' + document.documentElement.dataset.theme + '</span>');
    },
    accent: function (args) {
      const buttons = paletteButtons();
      if (!buttons.length) {
        print('<span class="warn">esta página no tiene paletas.</span>');
        return;
      }
      const names = buttons.map(function (b) { return b.dataset.accent || b.dataset.p; });
      let target = null;
      if (args[0]) {
        target = buttons.find(function (b) {
          return (b.dataset.accent || b.dataset.p || '').toLowerCase() === args[0].toLowerCase();
        });
      }
      if (!target) {
        const current = buttons.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
        target = buttons[(current + 1) % buttons.length];
      }
      target.click();
      print('<span class="cmt">paleta →</span> <span class="k">' + (target.dataset.accent || target.dataset.p) + '</span>\n\n' +
        '<span class="cmt">disponibles:</span> ' + names.join(', '));
    },
    term: function () {
      const amber = overlay.dataset.eggaccent === 'amber';
      overlay.dataset.eggaccent = amber ? 'green' : 'amber';
      print('<span class="cmt">terminal →</span> <span class="k">' + overlay.dataset.eggaccent + '</span>');
    },
    date: function () {
      print(new Date().toLocaleString('es-ES', { dateStyle: 'full', timeStyle: 'short' }));
    },
    history: function () {
      if (!history.length) { print('<span class="cmt">(vacío)</span>'); return; }
      print(history.map(function (h, i) { return '  ' + (i + 1) + '  ' + esc(h); }).join('\n'));
    },
    hint: function () {
      print('<span class="cmt">atajos:</span>\n' +
        '  <span class="k">Ctrl+Alt+Enter</span>  abrir / cerrar\n' +
        '  <span class="k">Esc</span>          cerrar\n' +
        '  <span class="k">↑ ↓</span>          historial\n' +
        '  <span class="k">Tab</span>          autocompletar\n' +
        '  <span class="k">Ctrl+L</span>       limpiar');
    },
    clear: function () {
      outEl.innerHTML = '';
      const intro = overlay.querySelector('#eggIntro');
      if (intro) intro.hidden = true;
      bootEl.hidden = true;
    },
    coffee: function () {
      print('<span class="warn">☕ 418 I\'m a teapot — pero el café está en camino.</span>');
    },
    sudo: function () {
      print('<span class="warn">nice try 😏</span> <span class="cmt">— este usuario no está en sudoers.</span>');
    },
    matrix: function () {
      print('<span class="k">Wake up, Neo…</span> <span class="cmt">🐇 sigue el conejo blanco.</span>');
    },
    exit: function () { closeEgg(); },
    quit: function () { closeEgg(); },
    close: function () { closeEgg(); },
    cls: function () { commands.clear(); }
  };
  commands['?'] = commands.help;

  function run(raw) {
    const text = raw.trim();
    if (!text) return;
    echo(text);
    history.push(text);
    historyIndex = history.length;
    const parts = text.split(/\s+/);
    const key = parts[0].toLowerCase();
    const args = parts.slice(1);
    const fn = commands[key];
    if (fn) fn(args);
    else print('<span class="warn">command not found:</span> ' + esc(text) + '\n\n<span class="cmt">prueba</span> <span class="k">help</span>');
  }

  function complete() {
    const value = inEl.value;
    let pool = null;
    if (!value.includes(' ')) {
      pool = commandNames;
    } else if (value.startsWith('open ')) {
      pool = Object.keys(targets).map(function (t) { return 'open ' + t; });
    } else if (value.startsWith('accent ')) {
      pool = paletteButtons().map(function (b) { return 'accent ' + (b.dataset.accent || b.dataset.p); });
    }
    if (!pool) return;
    const matches = pool.filter(function (c) { return c.indexOf(value) === 0 && c !== value; });
    if (!matches.length) return;
    if (matches.length === 1) {
      inEl.value = matches[0];
      return;
    }
    print('<span class="cmt">' + matches.join('   ') + '</span>');
  }

  function tickClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    document.querySelectorAll('.egg-clock').forEach(function (el) { el.textContent = time; });
    const uptime = document.getElementById('eggUptime');
    if (uptime) uptime.textContent = (now.getFullYear() - 2000) + ' years';
  }

  function runBoot() {
    bootEl.textContent = '';
    mainEl.hidden = true;
    let i = 0;
    (function next() {
      if (!opened) return;
      if (i >= bootLines.length) {
        bootEl.innerHTML += '<span class="cmt">ready — type a command.</span>\n';
        mainEl.hidden = false;
        booted = true;
        inEl.focus();
        const body = overlay.querySelector('#eggBody');
        body.scrollTop = 0;
        return;
      }
      bootEl.innerHTML += bootLines[i++] + '\n';
      setTimeout(next, reduce ? 0 : 170);
    })();
  }

  function openEgg() {
    if (opened) return;
    opened = true;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    overlay.classList.add('open');
    banner.classList.remove('show');
    trigger.setAttribute('aria-expanded', 'true');
    tickClock();
    if (!booted) runBoot();
    else {
      mainEl.hidden = false;
      setTimeout(function () { inEl.focus(); const b = overlay.querySelector('#eggBody'); b.scrollTop = 0; }, 30);
    }
  }

  function closeEgg() {
    if (!opened) return;
    opened = false;
    overlay.classList.remove('open');
    document.body.style.overflow = previousOverflow;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  }

  trigger.addEventListener('click', openEgg);
  overlay.querySelector('.egg-close').addEventListener('click', closeEgg);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeEgg();
  });

  overlay.querySelectorAll('.egg-acc button').forEach(function (b) {
    b.addEventListener('click', function () {
      overlay.dataset.eggaccent = b.dataset.egg;
    });
  });

  const winEl = overlay.querySelector('.egg-win');
  if (winEl) {
    winEl.addEventListener('click', function (e) {
      if (e.target.closest('a, button, input, select, textarea, label')) return;
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && sel.rangeCount && String(sel).length) return;
      inEl.focus();
    });
  }

  inEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      run(inEl.value);
      inEl.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      historyIndex = Math.max(0, historyIndex - 1);
      inEl.value = history[historyIndex] || '';
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      inEl.value = history[historyIndex] || '';
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key === 'l' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      outEl.innerHTML = '';
    } else if (e.key === 'Escape') {
      closeEgg();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && opened) {
      closeEgg();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.altKey && (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter')) {
      e.preventDefault();
      if (opened) closeEgg(); else openEgg();
    }
  });

  document.addEventListener('click', function (e) {
    const a = e.target.closest('a');
    if (a && overlay.contains(a)) e.stopPropagation();
  }, true);

  setInterval(tickClock, 15000);

  const params = new URLSearchParams(location.search);
  if (params.has('egg')) {
    if (params.get('egg') === 'amber') overlay.dataset.eggaccent = 'amber';
    setTimeout(openEgg, 350);
  }
  if (location.hash === '#terminal') setTimeout(openEgg, 350);
  if (params.get('cmd')) setTimeout(function () { run(params.get('cmd')); }, 1400);
})();
