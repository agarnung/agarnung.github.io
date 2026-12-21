(function () {
  if (window.__agentFallback) return;
  window.__agentFallback = true;

  var host = document.querySelector('portfolio-agent');
  if (!host) return;

  var fab = null, panel = null;

  function injectStyle() {
    if (document.getElementById('agentFallbackStyle')) return;
    var style = document.createElement('style');
    style.id = 'agentFallbackStyle';
    style.textContent = [
      '.af-fab{position:fixed;right:18px;bottom:18px;z-index:69;width:52px;height:52px;border-radius:50%;border:1px solid #3a4150;background:radial-gradient(circle at 32% 28%,#232a37,#12161f);color:#c7cde4;display:grid;place-items:center;cursor:pointer;box-shadow:0 14px 34px -14px rgba(0,0,0,.7);transition:transform .2s,box-shadow .2s,border-color .2s}',
      '.af-fab:hover{transform:translateY(-2px);border-color:#5b647a;box-shadow:0 18px 40px -14px rgba(0,0,0,.85)}',
      '.af-panel{position:fixed;right:18px;bottom:82px;z-index:69;width:min(340px,calc(100vw - 36px));border:1px solid var(--line,rgba(255,255,255,.12));border-radius:16px;background:var(--bg,#0b0d16);color:var(--text,#eef1ff);box-shadow:0 30px 70px -30px rgba(0,0,0,.8);overflow:hidden;font:400 13px/1.5 Inter,system-ui,sans-serif}',
      '.af-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,rgba(255,255,255,.12));font-weight:600}',
      '.af-dot{width:8px;height:8px;border-radius:50%;background:#ffb020;box-shadow:0 0 8px #ffb020}',
      '.af-close{margin-left:auto;background:transparent;border:0;color:var(--muted,#9aa3bd);cursor:pointer;font-size:14px;padding:2px 4px}',
      '.af-body{padding:14px;display:flex;flex-direction:column;gap:8px}',
      '.af-msg{max-width:88%;padding:9px 12px;border-radius:12px 12px 12px 4px;background:color-mix(in srgb,var(--acc,#ffa24c) 16%,transparent);color:var(--text,#eef1ff)}',
      '.af-cmt{color:var(--muted,#9aa3bd);font-size:11.5px}',
      '.af-form{display:flex;gap:8px;padding:12px 14px;border-top:1px solid var(--line,rgba(255,255,255,.12))}',
      '.af-in{flex:1;min-width:0;background:var(--inputbg,rgba(255,255,255,.05));border:1px solid var(--line,rgba(255,255,255,.12));border-radius:9px;color:inherit;padding:8px 10px;font:inherit}',
      '.af-send{border:0;border-radius:9px;padding:8px 12px;background:linear-gradient(120deg,var(--acc,#ffa24c),var(--acc2,#ff6b35));color:#160a04;font:600 12px/1 Inter,system-ui,sans-serif;cursor:pointer;opacity:.55}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function build() {
    if (fab) return;
    if (window.customElements && customElements.get('portfolio-agent')) return;
    injectStyle();
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'af-fab';
    fab.setAttribute('aria-label', 'Agente LLM (modo de prueba)');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">' +
      '<line x1="12" y1="3.2" x2="12" y2="7.4" stroke="currentColor" stroke-width="1.6"/>' +
      '<circle cx="12" cy="3" r="1.3" fill="currentColor"/>' +
      '<rect x="4" y="7.4" width="16" height="11.6" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<circle cx="9" cy="12.4" r="1.5" fill="currentColor"/>' +
      '<circle cx="15" cy="12.4" r="1.5" fill="currentColor"/>' +
      '<line x1="9.2" y1="15.9" x2="14.8" y2="15.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
      '</svg>';
    panel = document.createElement('div');
    panel.className = 'af-panel';
    panel.hidden = true;
    panel.innerHTML =
      '<div class="af-head"><span class="af-dot"></span> Agente LLM' +
      '<button type="button" class="af-close" aria-label="Cerrar">✕</button></div>' +
      '<div class="af-body"><div class="af-msg">El servicio del agente no está disponible ahora mismo.</div>' +
      '<div class="af-cmt">Marcador de posición: así se verá el chat cuando el servicio esté activo.</div></div>' +
      '<form class="af-form"><input class="af-in" type="text" placeholder="Escribe un mensaje…" disabled>' +
      '<button type="submit" class="af-send" disabled>Enviar</button></form>';
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      fab.setAttribute('aria-expanded', String(open));
    });
    panel.querySelector('.af-close').addEventListener('click', function () {
      panel.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
    });
  }

  function remove() {
    if (fab) { fab.remove(); fab = null; }
    if (panel) { panel.remove(); panel = null; }
  }

  if (window.customElements && customElements.whenDefined) {
    customElements.whenDefined('portfolio-agent').then(remove, function () {});
  }
  setTimeout(function () {
    if (window.customElements && customElements.get('portfolio-agent')) return;
    build();
  }, 2500);
})();
