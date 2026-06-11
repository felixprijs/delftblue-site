/* ================================================================
   DELFT BLUE GIN — MAIN.JS
   Handles: DOM injection from CONTENT, mobile menu, scroll nav,
   IntersectionObserver animations, parallax, Leaflet map,
   contact form via Web3Forms.
   ================================================================ */

/* ─── Web3Forms access key ────────────────────────────────────── *
 * Get your free key at https://web3forms.com — paste it below.  */
const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE';

/* ─── Run after DOM is ready ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectContent();
  initNav();
  initScrollAnimations();
  initParallax();
  initMapLazy();
  initContactForm();
});

/* ================================================================
   1. CONTENT INJECTION
   Reads from CONTENT (defined in content.js) and populates DOM.
   ================================================================ */
function injectContent() {
  const C = CONTENT;

  /* Logo / bottle / hero images */
  setImg('nav-logo-img',    C.images.logo);
  setImg('hero-logo',       C.images.logo);
  setImg('footer-logo-img', C.images.logo);
  setImg('hero-bottle',     C.images.bottle);
  setImg('history-img',     C.images.history);

  /* New images */
  setImg('feature-img',     C.images.nice);
  setImg('bike-img',        C.images.bike);
  setImg('markt-img',       C.images.markt);
  setImg('liquorstore-img', C.images.liquorstore);
  setImg('botanicals-img',  C.images.botanicals);

  /* Gallery description paragraph above the Delft photos */
  setText('story-gallery-text', C.ourStory.galleryText);

  /* Nav links — desktop, mobile overlay, footer */
  const navLinks       = document.getElementById('nav-links');
  const mobileNavLinks = document.getElementById('mobile-nav-links');
  const footerNav      = document.getElementById('footer-nav');

  C.nav.links.forEach(link => {
    const li = `<li><a href="${link.href}">${link.label}</a></li>`;
    navLinks.insertAdjacentHTML('beforeend', li);
    mobileNavLinks.insertAdjacentHTML('beforeend', li);
    footerNav.insertAdjacentHTML('beforeend', li);
  });

  /* Hero */
  const badge = document.getElementById('hero-badge');
  badge.textContent = C.hero.badge;
  badge.setAttribute('aria-label', C.hero.badge);
  document.getElementById('hero-tagline').textContent = C.hero.tagline;

  /* Our Gin */
  setText('our-gin-script',  C.ourGin.scriptWord);
  setText('our-gin-heading', C.ourGin.heading);
  setText('our-gin-intro',   C.ourGin.intro);

  const specsRow = document.getElementById('specs-row');
  C.ourGin.specs.forEach(spec => {
    specsRow.insertAdjacentHTML('beforeend', `
      <div class="spec-block">
        <span class="spec-value">${spec.value}</span>
        <span class="spec-label">${spec.label}</span>
      </div>`);
  });

  const tastingGrid = document.getElementById('tasting-grid');
  C.ourGin.tastingNotes.forEach(note => {
    tastingGrid.insertAdjacentHTML('beforeend', `
      <article class="tasting-note">
        <span class="tasting-note-heading">${note.heading}</span>
        <p>${note.copy}</p>
      </article>`);
  });

  /* Our Story */
  setText('our-story-script',  C.ourStory.scriptWord);
  setText('our-story-heading', C.ourStory.heading);
  const storyBody = document.getElementById('our-story-body');
  C.ourStory.paragraphs.forEach(para => {
    storyBody.insertAdjacentHTML('beforeend', `<p>${para}</p>`);
  });

  /* Botanicals — split list into left (I–V) and right (VI–X) */
  setText('botanicals-script',  C.botanicals.scriptWord);
  setText('botanicals-heading', C.botanicals.heading);
  setText('botanicals-intro',   C.botanicals.intro);

  const botLeft  = document.getElementById('botanicals-left');
  const botRight = document.getElementById('botanicals-right');

  C.botanicals.list.forEach((name, i) => {
    const item = `
      <li class="botanical-item">
        <span class="botanical-numeral" aria-hidden="true"></span>
        <span class="botanical-name">${name}</span>
      </li>`;
    if (i < 5) {
      botLeft.insertAdjacentHTML('beforeend', item);
    } else {
      botRight.insertAdjacentHTML('beforeend', item);
    }
  });

  /* Where to Buy */
  setText('where-script',         C.whereToBuy.scriptWord);
  setText('where-to-buy-heading', C.whereToBuy.heading);

  const stockistsList = document.getElementById('stockists-list');
  C.whereToBuy.stockists.forEach(s => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.name + ', ' + s.address)}`;
    stockistsList.insertAdjacentHTML('beforeend', `
      <li class="stockist-list-item">
        <span class="stockist-list-name">${s.name}</span>
        <span class="stockist-list-address">${s.address}</span>
        <a class="stockist-list-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer"
           aria-label="Get directions to ${s.name}">
          Get directions →
        </a>
      </li>`);
  });

  const stockistCta = document.getElementById('stockist-cta');
  stockistCta.innerHTML = C.whereToBuy.cta.replace(
    'Get in touch below',
    '<a href="#contact">Get in touch below</a>'
  );

  /* Instagram */
  setText('instagram-script', C.instagram.scriptWord);
  setText('instagram-heading', C.instagram.heading);

  const instagramGrid = document.getElementById('instagram-grid');
  const instagramSvg = `
    <svg class="instagram-icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.5" width="28" height="28" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>`;

  C.instagram.feedImages.forEach(key => {
    const img = C.images[key];
    if (!img) return;
    instagramGrid.insertAdjacentHTML('beforeend', `
      <a class="instagram-tile" href="${C.instagram.url}"
         target="_blank" rel="noopener noreferrer"
         aria-label="View on Instagram">
        <img src="${img.src}" alt="${img.alt}" loading="lazy">
        <div class="instagram-overlay" aria-hidden="true">
          ${instagramSvg}
        </div>
      </a>`);
  });

  const ctaBtn = document.getElementById('instagram-cta-btn');
  if (ctaBtn) {
    ctaBtn.innerHTML = `<span>${C.instagram.buttonLabel}</span>`;
    ctaBtn.setAttribute('aria-label', `${C.instagram.buttonLabel} — opens Instagram`);
  }

  /* Contact */
  setText('contact-script',  C.contact.scriptWord);
  setText('contact-heading', C.contact.heading);
  setText('contact-copy',    C.contact.copy);

  const addr = document.getElementById('contact-address');
  addr.innerHTML = `
    <a href="mailto:${C.contact.email}">${C.contact.email}</a><br>
    ${C.contact.address}`;

  const formFields = document.getElementById('form-fields');
  C.contact.form.fields.forEach(field => {
    const req     = field.required ? ' required' : '';
    const ariaReq = field.required ? ' aria-required="true"' : '';
    if (field.type === 'textarea') {
      formFields.insertAdjacentHTML('beforeend', `
        <div class="form-group">
          <label class="form-label" for="field-${field.name}">${field.label}</label>
          <textarea
            id="field-${field.name}"
            name="${field.name}"
            class="form-textarea"
            placeholder="${field.label}"
            ${req}${ariaReq}
          ></textarea>
        </div>`);
    } else {
      formFields.insertAdjacentHTML('beforeend', `
        <div class="form-group">
          <label class="form-label" for="field-${field.name}">${field.label}</label>
          <input
            id="field-${field.name}"
            name="${field.name}"
            type="${field.type}"
            class="form-input"
            placeholder="${field.label}"
            ${req}${ariaReq}
          >
        </div>`);
    }
  });

  formFields.insertAdjacentHTML('beforeend', `
    <button type="submit" class="form-submit" id="form-submit">
      <span>${C.contact.form.submitLabel}</span>
    </button>`);

  /* Footer */
  setText('footer-copyright', C.footer.copyright);
}

/* ── Helpers ─────────────────────────────────────────────────── */
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setImg(id, imgData) {
  const el = document.getElementById(id);
  if (el) {
    el.src = imgData.src;
    el.alt = imgData.alt;
  }
}

/* ================================================================
   2. NAVIGATION
   ================================================================ */
function initNav() {
  const nav         = document.getElementById('site-nav');
  const hamburger   = document.getElementById('nav-hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const closeBtn    = document.getElementById('mobile-menu-close');
  const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-links a');
  const hero        = document.getElementById('hero');

  function updateNavBg() {
    const heroH = hero ? hero.offsetHeight : window.innerHeight;
    nav.classList.toggle('scrolled', window.scrollY > heroH - 80);
  }

  window.addEventListener('scroll', updateNavBg, { passive: true });
  updateNavBg();

  function openMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ================================================================
   3. SCROLL ANIMATIONS (IntersectionObserver)
   ================================================================ */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ================================================================
   4. HERO BOTTLE PARALLAX
   Applies gentle drift to the wrapper div; float animation stays
   on the img so they don't conflict.
   ================================================================ */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero     = document.getElementById('hero');
  const parallax = document.getElementById('hero-bottle-parallax');
  if (!hero || !parallax) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroH   = hero.offsetHeight;
        if (scrollY < heroH) {
          parallax.style.transform = `translateY(${scrollY * 0.18}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ================================================================
   5. LEAFLET MAP — lazy-initialised via IntersectionObserver
   CartoDB Positron tiles, custom navy/gold markers, popups with
   Google Maps directions link.
   ================================================================ */
function initMapLazy() {
  const mapEl = document.getElementById('stockist-map');
  if (!mapEl || typeof L === 'undefined') return;

  if (!('IntersectionObserver' in window)) {
    initMap();
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      if (entries[0].isIntersecting) {
        observer.disconnect();
        initMap();
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(mapEl);
}

function initMap() {
  const mapEl = document.getElementById('stockist-map');
  if (!mapEl || mapEl._leaflet_id) return; /* already initialised */

  const stockists = CONTENT.whereToBuy.stockists;

  /* Centre on Delft */
  const map = L.map('stockist-map', {
    center:    [52.0116, 4.3592],
    zoom:      13,
    zoomControl: true,
    scrollWheelZoom: false
  });

  /* CartoDB Positron — clean light tiles that match the light section */
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  /* Custom pin — navy diamond with gold border */
  const markerIcon = L.divIcon({
    className: 'dbg-map-marker',
    html: `<svg viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="32">
      <path d="M12 1C6.48 1 2 5.48 2 11c0 7.5 10 20 10 20S22 18.5 22 11c0-5.52-4.48-10-10-10z"
            fill="#0a1628" stroke="#c9a227" stroke-width="1.5"/>
      <circle cx="12" cy="11" r="3.5" fill="#c9a227"/>
    </svg>`,
    iconSize:   [24, 32],
    iconAnchor: [12, 32],
    popupAnchor:[0, -34]
  });

  stockists.forEach(s => {
    if (typeof s.lat !== 'number' || typeof s.lng !== 'number') return;

    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.name + ', ' + s.address)}`;
    const popup = L.popup({ className: '' }).setContent(`
      <div class="dbg-popup">
        <strong>${s.name}</strong>
        <span>${s.address}</span>
        <a href="${directionsUrl}" target="_blank" rel="noopener noreferrer">
          Get directions →
        </a>
      </div>`);

    L.marker([s.lat, s.lng], { icon: markerIcon })
      .bindPopup(popup)
      .addTo(map);
  });

  /* Fix potential grey-tile rendering after hidden init */
  setTimeout(() => map.invalidateSize(), 150);
}

/* ================================================================
   6. CONTACT FORM — Web3Forms
   ================================================================ */
function initContactForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const submitBtn = document.getElementById('form-submit');
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_KEY);
    data.append('subject',    'New message from delftbluegin.nl');

    submitBtn.disabled = true;
    setStatus('', '');

    try {
      const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();

      if (json.success) {
        setStatus('success', 'Thank you — your message has been sent. Proost!');
        form.reset();
      } else {
        setStatus('error', json.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error', 'Unable to send message. Please email us directly at hello@delftbluegin.nl');
    } finally {
      submitBtn.disabled = false;
    }
  });

  function setStatus(type, message) {
    status.textContent = message;
    status.className   = 'form-status' + (type ? ' ' + type : '');
  }
}
