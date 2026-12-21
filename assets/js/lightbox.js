(function () {
  'use strict';

  var overlay = null;
  var overlayImage = null;
  var closeButton = null;
  var lastFocus = null;

  function buildOverlay() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.className = 'image-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Imagen ampliada');
    overlay.hidden = true;

    closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'image-lightbox-close';
    closeButton.setAttribute('aria-label', 'Cerrar imagen ampliada');
    closeButton.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    overlayImage = document.createElement('img');
    overlayImage.alt = '';

    overlay.appendChild(closeButton);
    overlay.appendChild(overlayImage);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeLightbox();
    });
    closeButton.addEventListener('click', closeLightbox);
    overlayImage.addEventListener('click', function (event) {
      event.stopPropagation();
    });
  }

  function openLightbox(image) {
    buildOverlay();
    var src = image.currentSrc || image.src;
    if (!src) return;
    overlayImage.src = src;
    overlayImage.alt = image.alt || '';
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('lightbox-open');
    window.requestAnimationFrame(function () {
      overlay.classList.add('is-open');
    });
    closeButton.focus();
  }

  function closeLightbox() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    window.setTimeout(function () {
      overlay.hidden = true;
      overlayImage.src = '';
    }, 180);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function isEligible(image) {
    if (image.dataset.noLightbox !== undefined) return false;
    if (image.classList.contains('no-lightbox')) return false;
    if (image.closest('.navbar, .footer, .social, .post-card, .project-card, .music-card, table')) return false;
    return true;
  }

  function enhance(image) {
    if (image.dataset.lightboxReady) return;
    if (!isEligible(image)) return;
    image.dataset.lightboxReady = '1';
    image.classList.add('lightbox-image');
    image.title = image.title || 'Pulsa para ampliar';

    var link = image.closest('a');
    var target = link || image;
    var wrapper = document.createElement('span');
    wrapper.className = 'lightbox-trigger';
    var display = window.getComputedStyle(target).display;
    if (display === 'block' || display === 'flex') {
      wrapper.className += ' lightbox-trigger--block';
    }

    target.parentNode.insertBefore(wrapper, target);
    wrapper.appendChild(target);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'lightbox-expand';
    button.setAttribute('aria-label', 'Ampliar imagen');
    button.title = 'Ampliar imagen';
    button.innerHTML = '&#x2922;';
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      openLightbox(image);
    });
    wrapper.appendChild(button);

    if (!link) {
      image.addEventListener('click', function (event) {
        event.preventDefault();
        openLightbox(image);
      });
    }
  }

  function init() {
    document.querySelectorAll('.prose img, .markdown-body img, .post-header-image img, .paper-card img').forEach(enhance);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeLightbox();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
