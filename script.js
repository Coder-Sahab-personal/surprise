/* ==========================================================================
   4 Years of Us — Anniversary Website
   Unslopped: warm, quiet, intentional.
   ========================================================================== */

/* ---------- 1. Your photos ---------- */
const PHOTOS = [
  {
    src: 'photos/placeholder.jpg',
    caption: 'Our first photo together'
  },
  // Add your own like this:
  // {
  //   src: 'photos/our-first-date.jpg',
  //   caption: 'Our first date'
  // },
  // {
  //   src: 'photos/trip-to-the-beach.jpg',
  //   caption: 'Beach weekend'
  // },
];

/* ---------- 1b. Photobooth photos ---------- */
/* Photos strung on the rope. Save your images to the photos/ folder. */
const PHOTOBOOTH_PHOTOS = [
  {
    src: 'photos/photo1.jpg',
    caption: 'Pout selfie'
  },
  {
    src: 'photos/photo2.jpg',
    caption: 'Masked moments'
  },
  {
    src: 'photos/photo3.jpg',
    caption: 'Cheek kiss'
  },
  {
    src: 'photos/photo4.jpg',
    caption: 'Side by side'
  },
  {
    src: 'photos/photo5.jpg',
    caption: 'Sunglasses day'
  },
  {
    src: 'photos/photo6.jpg',
    caption: 'Nature hangout'
  },
  {
    src: 'photos/photo7.jpg',
    caption: 'Scooter ride'
  },
  {
    src: 'photos/photo8.jpg',
    caption: 'Cozy indoor'
  },
  {
    src: 'photos/photo9.jpg',
    caption: 'Silly sunglasses'
  },
  {
    src: 'photos/photo10.jpg',
    caption: 'Lazy day'
  },
];

/* ---------- 2. Reveal on scroll ---------- */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---------- 3. Navbar scroll state ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
    });
  });
}

/* ---------- 4. Lightbox helper ---------- */
function openLightbox(src, caption) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  if (!lightbox) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Memory';
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- 4. Photo gallery (removed) ---------- */
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');

  if (!grid) return;

  PHOTOS.forEach((photo, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item reveal';
    figure.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption || 'Memory'}" loading="lazy">
      <div class="gallery-overlay">
        <svg class="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/></svg>
      </div>
    `;
    figure.dataset.index = index;
    grid.appendChild(figure);
  });

  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    const index = item.dataset.index;
    const photo = PHOTOS[index];
    openLightbox(photo.src, photo.caption || '');
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ---------- 6. Photobooth rope ---------- */
function initPhotobooth() {
  const rope = document.getElementById('photoboothRope');
  const cards = document.getElementById('photoCards');
  if (!rope || !cards) return;

  const photos = PHOTOBOOTH_PHOTOS.length > 0 ? PHOTOBOOTH_PHOTOS : PHOTOS;
  if (photos.length === 0) return;

  const containerWidth = 900;

  // Draw a slightly sagging rope line (signature detail)
  const points = [];
  const segments = 40;
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * containerWidth;
    const sag = Math.sin((i / segments) * Math.PI) * 25;
    points.push(`${x},${100 + sag}`);
  }
  rope.setAttribute('d', `M ${points.join(' L ')}`);
  rope.setAttribute('stroke', '#8c5e46');
  rope.setAttribute('stroke-width', '2.5');
  rope.setAttribute('fill', 'none');
  rope.setAttribute('stroke-linecap', 'round');

  // Split into two rows of 5
  const rowCount = 2;
  const perRow = 5;

  photos.forEach((photo, i) => {
    const row = Math.floor(i / perRow);       // 0 = top row, 1 = bottom row
    const col = i % perRow;                   // 0 to 4 within each row

    // Evenly spaced across the width, centred
    const x = 6 + (col / (perRow - 1)) * 74;

    // Two vertical levels with generous spacing so captions stay visible
    const y = row === 0 ? 140 : 410;

    // Photo card
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.left = x + '%';
    card.style.top = y + 'px';
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption || 'Memory'}" loading="lazy">
      <div class="caption">${photo.caption || ''}</div>
    `;
    card.addEventListener('click', () => {
      openLightbox(photo.src, photo.caption || '');
    });
    cards.appendChild(card);
  });
}

/* ---------- 7. Smooth scroll for anchor links ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavbar();
  initPhotobooth();
  initSmoothScroll();
});
