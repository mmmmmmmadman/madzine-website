/**
 * MADZINE Brand Website - Main Interactive Logic
 * Pure JavaScript, no frameworks.
 */

/* =========================================================
   1. Dark Mode Toggle
   ========================================================= */
const DarkMode = {
  STORAGE_KEY: 'madzine-mode',
  ATTR: 'data-mode',
  SUN_SVG: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>',
  MOON_SVG: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',

  init() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const mode = saved || (prefersDark ? 'dark' : 'light');
    this._apply(mode);

    const btn = document.getElementById('mode-toggle');
    if (btn) {
      btn.addEventListener('click', () => this.toggle());
    }
  },

  toggle() {
    const current = document.documentElement.getAttribute(this.ATTR);
    const next = current === 'dark' ? 'light' : 'dark';
    this._apply(next);
    localStorage.setItem(this.STORAGE_KEY, next);
  },

  _apply(mode) {
    document.documentElement.setAttribute(this.ATTR, mode);
    const btn = document.getElementById('mode-toggle');
    if (btn) {
      btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      /* SVG drawn in currentColor: iPhone renders the U+2600 sun as a yellow emoji */
      btn.innerHTML = mode === 'dark' ? this.SUN_SVG : this.MOON_SVG;
    }
  }
};

/* =========================================================
   2. Mobile Navigation
   ========================================================= */
const MobileNav = {
  init() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => this._toggle(toggle, nav));

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => this._close(toggle, nav));
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('is-open')) {
        this._close(toggle, nav);
      }
    });
  },

  _toggle(toggle, nav) {
    const open = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  },

  _close(toggle, nav) {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
};

/* =========================================================
   3. Smooth Scroll Header Behavior
   ========================================================= */
const HeaderScroll = {
  SCROLLED_CLASS: 'header--scrolled',

  init() {
    const header = document.querySelector('header');
    if (!header) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this._update(header);
          ticking = false;
        });
        ticking = true;
      }
    });

    this._update(header);
  },

  _update(header) {
    const offset = window.scrollY;
    if (offset > 60) {
      header.classList.add(this.SCROLLED_CLASS);
    } else {
      header.classList.remove(this.SCROLLED_CLASS);
    }
  }
};

/* =========================================================
   4. Scroll Reveal (fade-in on enter viewport)
   ========================================================= */
const ScrollReveal = {
  init() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));
  }
};

/* =========================================================
   5. Slideshow (works page category images)
   ========================================================= */
const Slideshow = {
  INTERVAL: 10000, // 10 seconds

  init() {
    const slideshows = document.querySelectorAll('.works-category__slideshow');
    if (!slideshows.length) return;

    slideshows.forEach((container) => {
      const images = container.querySelectorAll('img');
      if (images.length <= 1) return;

      let current = 0;

      setInterval(() => {
        images[current].classList.remove('active');
        current = (current + 1) % images.length;
        images[current].classList.add('active');
      }, this.INTERVAL);
    });
  }
};

/* =========================================================
   6. Page Transition (fade-in / fade-out)
   ========================================================= */
const PageTransition = {
  _navigating: false,

  init() {
    // Fade-in on load
    document.body.classList.add('page-enter');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove('page-enter');
        document.body.classList.add('page-ready');
      });
    });

    // Restore from bfcache (browser back/forward)
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        this._navigating = false;
        document.body.classList.remove('page-exit', 'page-enter');
        document.body.classList.add('page-ready');
      }
    });

    // Fade-out on navigation
    document.addEventListener('click', (e) => {
      if (this._navigating) return;

      var link = e.target.closest('a[href]');
      if (!link) return;

      var href = link.getAttribute('href');
      // Skip external links, anchors, javascript, new-tab links
      if (!href ||
          href.startsWith('#') ||
          href.startsWith('javascript') ||
          href.startsWith('http') ||
          link.target === '_blank') return;

      e.preventDefault();
      this._navigating = true;
      document.body.classList.remove('page-ready');
      document.body.classList.add('page-exit');

      setTimeout(function() {
        window.location.href = href;
      }, 500);
    });
  }
};

/* =========================================================
   7. Lightbox Navigation (prev/next buttons + arrow keys)
   ========================================================= */
const Lightbox = {
  init() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const thumbs = document.querySelectorAll('.thumb-strip__item');
    if (!lightbox || !lightboxImg || thumbs.length < 2) return;

    this._injectStyles();

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lightbox__nav lightbox__nav--prev';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.textContent = '‹';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lightbox__nav lightbox__nav--next';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.textContent = '›';

    lightbox.appendChild(prevBtn);
    lightbox.appendChild(nextBtn);

    const navigate = (dir) => {
      const all = Array.from(document.querySelectorAll('.thumb-strip__item'));
      if (!all.length) return;
      let idx = all.findIndex((t) => t.classList.contains('active'));
      if (idx === -1) idx = 0;
      const next = all[(idx + dir + all.length) % all.length];

      if (typeof window.switchImage === 'function') {
        window.switchImage(next);
      } else {
        all.forEach((t) => t.classList.remove('active'));
        next.classList.add('active');
        const mainImg = document.getElementById('main-image');
        if (mainImg) {
          mainImg.src = next.dataset.full;
          mainImg.alt = next.alt;
        }
      }
      lightboxImg.src = next.dataset.full;
      lightboxImg.alt = next.alt;
    };

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navigate(-1);
    });
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navigate(1);
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigate(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigate(1);
      }
    });
  },

  _injectStyles() {
    if (document.getElementById('lightbox-nav-styles')) return;
    const css = `
.lightbox__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 1px solid var(--border-default);
  background: oklch(0.15 0.005 55 / 0.65);
  color: var(--text-primary);
  font-size: 32px;
  line-height: 1;
  font-family: var(--font-display, sans-serif);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  z-index: 310;
  transition:
    background var(--duration-normal) var(--ease-default),
    border-color var(--duration-normal) var(--ease-default);
}
.lightbox__nav:hover {
  background: oklch(0.25 0.005 55 / 0.85);
  border-color: var(--color-primary);
}
.lightbox__nav--prev { left: 24px; }
.lightbox__nav--next { right: 24px; }
@media (max-width: 768px) {
  .lightbox__nav { width: 44px; height: 44px; font-size: 24px; }
  .lightbox__nav--prev { left: 12px; }
  .lightbox__nav--next { right: 12px; }
}
`;
    const style = document.createElement('style');
    style.id = 'lightbox-nav-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }
};

/* =========================================================
   8. Lightbox Zoom (tap image: fit <-> actual pixels, pan)
   Independent of Lightbox above so single-image pages work.
   ========================================================= */
const LightboxZoom = {
  DRAG_SLOP: 8,

  init() {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lightbox || !img) return;

    this._injectStyles();
    this.lightbox = lightbox;
    this.img = img;
    this.zoomed = false;

    /* Scroll container: nav buttons stay fixed on the overlay, image scrolls inside */
    const scroller = document.createElement('div');
    scroller.className = 'lightbox__scroller';
    img.parentNode.insertBefore(scroller, img);
    scroller.appendChild(img);
    this.scroller = scroller;

    img.draggable = false;

    /* Drag tracking: a pointer that moved is a pan, never a click */
    let down = null;
    let mousePan = null;
    lightbox.addEventListener('pointerdown', (e) => {
      down = { x: e.clientX, y: e.clientY };
      if (this.zoomed && e.pointerType === 'mouse' && e.button === 0 && scroller.contains(e.target)) {
        e.preventDefault();
        mousePan = { x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop };
        lightbox.classList.add('is-panning');
      }
    });
    window.addEventListener('pointermove', (e) => {
      if (!mousePan) return;
      scroller.scrollLeft = mousePan.left - (e.clientX - mousePan.x);
      scroller.scrollTop = mousePan.top - (e.clientY - mousePan.y);
    });
    const endPan = () => {
      mousePan = null;
      lightbox.classList.remove('is-panning');
    };
    window.addEventListener('pointerup', endPan);
    window.addEventListener('pointercancel', () => {
      endPan();
      down = null; /* browser took over for native touch scroll */
    });

    /* Capture phase: runs before the page's inline onclick="closeLightbox()" */
    lightbox.addEventListener('click', (e) => {
      const moved = !down ||
        Math.abs(e.clientX - down.x) > this.DRAG_SLOP ||
        Math.abs(e.clientY - down.y) > this.DRAG_SLOP;
      /* Keyboard-triggered clicks (detail 0) have no pointer history */
      if (e.detail !== 0 && moved) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      if (e.target === img) {
        e.stopPropagation();
        this._toggle(e.clientX, e.clientY);
      }
    }, true);

    /* Reset to fit whenever the lightbox opens/closes or the image changes.
       Only the is-open transition counts: our own is-zoomed class must not reset. */
    let wasOpen = lightbox.classList.contains('is-open');
    new MutationObserver(() => {
      const isOpen = lightbox.classList.contains('is-open');
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      this._setFit();
      requestAnimationFrame(() => this._updateZoomable());
    }).observe(lightbox, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(() => {
      this._setFit();
      requestAnimationFrame(() => this._updateZoomable());
    }).observe(img, { attributes: true, attributeFilter: ['src'] });
    img.addEventListener('load', () => this._updateZoomable());
    window.addEventListener('resize', () => {
      if (!this.zoomed) this._updateZoomable();
    });
  },

  _canZoom() {
    const img = this.img;
    if (!img.naturalWidth || !img.naturalHeight) return false;
    const r = img.getBoundingClientRect();
    return img.naturalWidth > r.width + 1 || img.naturalHeight > r.height + 1;
  },

  _updateZoomable() {
    if (this.zoomed) return;
    this.lightbox.classList.toggle('is-zoomable', this.lightbox.classList.contains('is-open') && this._canZoom());
  },

  _toggle(clientX, clientY) {
    if (this.zoomed) {
      this._setFit();
      this._updateZoomable();
      return;
    }
    if (!this._canZoom()) return;

    const img = this.img;
    const r = img.getBoundingClientRect();
    const fx = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
    const fy = Math.min(Math.max((clientY - r.top) / r.height, 0), 1);

    this.zoomed = true;
    img.style.width = img.naturalWidth + 'px';
    img.style.height = img.naturalHeight + 'px';
    this.lightbox.classList.remove('is-zoomable');
    this.lightbox.classList.add('is-zoomed');

    /* Keep the tapped point under the finger / cursor */
    const s = this.scroller;
    const sr = s.getBoundingClientRect();
    s.scrollLeft = img.offsetLeft + fx * img.naturalWidth - (clientX - sr.left);
    s.scrollTop = img.offsetTop + fy * img.naturalHeight - (clientY - sr.top);
  },

  _setFit() {
    if (!this.zoomed && !this.lightbox.classList.contains('is-zoomed')) return;
    this.zoomed = false;
    this.img.style.width = '';
    this.img.style.height = '';
    this.lightbox.classList.remove('is-zoomed', 'is-panning');
    this.scroller.scrollLeft = 0;
    this.scroller.scrollTop = 0;
  },

  _injectStyles() {
    if (document.getElementById('lightbox-zoom-styles')) return;
    const css = `
.lightbox__scroller {
  position: absolute;
  inset: 0;
  display: flex;
  overflow: hidden;
  overscroll-behavior: contain;
}
.lightbox__scroller > img {
  margin: auto;
  flex: none;
  -webkit-user-drag: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.lightbox.is-zoomable .lightbox__scroller > img { cursor: zoom-in; }
.lightbox.is-zoomed .lightbox__scroller {
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x pan-y;
}
.lightbox.is-zoomed .lightbox__scroller > img {
  max-width: none;
  max-height: none;
  cursor: zoom-out;
}
.lightbox.is-panning .lightbox__scroller > img { cursor: grabbing; }
`;
    const style = document.createElement('style');
    style.id = 'lightbox-zoom-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }
};

/* =========================================================
   9. Initialization
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  DarkMode.init();
  MobileNav.init();
  HeaderScroll.init();
  ScrollReveal.init();
  Slideshow.init();
  PageTransition.init();
  Lightbox.init();
  LightboxZoom.init();
});
