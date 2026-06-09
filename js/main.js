/* ============================================================
   OneSanchara — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll Progress ─────────────────────────────────── */
  const progress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    if (!progress) return;
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progress.style.width = pct + '%';
  }, { passive: true });

  /* ── Navbar scroll behaviour ─────────────────────────── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ─────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('.mobile-nav a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileNav?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── Hero slider ─────────────────────────────────────── */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  let current = 0, timer;

  function showSlide(n) {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');
  }

  function autoPlay() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { showSlide(i); autoPlay(); });
  });

  if (slides.length) { showSlide(0); autoPlay(); }

  /* ── Scroll reveal (Intersection Observer) ───────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* ── Counter animation ───────────────────────────────── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const tick = () => {
      current = Math.min(current + increment, target);
      const display = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
      el.textContent = prefix + display + suffix;
      if (current < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  /* ── Destination tabs ────────────────────────────────── */
  const destTabs = document.querySelectorAll('.dest-tab');
  const destCards = document.querySelectorAll('.dest-card[data-region]');

  destTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      destTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const region = tab.dataset.region;
      destCards.forEach(card => {
        if (region === 'all' || card.dataset.region === region) {
          card.style.display = '';
          card.style.animation = 'fadeInUp .35s ease both';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ── Package filter tabs ─────────────────────────────── */
  const pkgTabs = document.querySelectorAll('.pkg-tab');
  const pkgCards = document.querySelectorAll('.pkg-card[data-cat]');

  pkgTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      pkgTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      pkgCards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ── Testimonials slider ─────────────────────────────── */
  const testiTrack = document.querySelector('.testi-track');
  const testiBtns  = document.querySelectorAll('.testi-btn');
  const testiDots  = document.querySelectorAll('.testi-dot');
  const testiCards = document.querySelectorAll('.testi-card');

  let testiIndex = 0;
  let testiPerView = window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1;

  function updateTesti() {
    if (!testiTrack) return;
    const cardW = testiCards[0]?.offsetWidth + 24 || 0;
    testiTrack.style.transform = `translateX(-${testiIndex * cardW}px)`;
    testiDots.forEach((d, i) => d.classList.toggle('active', i === testiIndex));
  }

  testiBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir === 'next' ? 1 : -1;
      const max = Math.max(0, testiCards.length - testiPerView);
      testiIndex = Math.min(Math.max(testiIndex + dir, 0), max);
      updateTesti();
    });
  });

  testiDots.forEach((dot, i) => {
    dot.addEventListener('click', () => { testiIndex = i; updateTesti(); });
  });

  let testiTimer = setInterval(() => {
    const max = Math.max(0, testiCards.length - testiPerView);
    testiIndex = testiIndex >= max ? 0 : testiIndex + 1;
    updateTesti();
  }, 4500);

  testiTrack?.parentElement?.addEventListener('mouseenter', () => clearInterval(testiTimer));
  testiTrack?.parentElement?.addEventListener('mouseleave', () => {
    testiTimer = setInterval(() => {
      const max = Math.max(0, testiCards.length - testiPerView);
      testiIndex = testiIndex >= max ? 0 : testiIndex + 1;
      updateTesti();
    }, 4500);
  });

  window.addEventListener('resize', () => {
    testiPerView = window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1;
    updateTesti();
  });

  /* ── Drag-to-scroll categories ───────────────────────── */
  const track = document.querySelector('.categories-track');
  if (track) {
    let isDown = false, startX, scrollLeft;

    track.addEventListener('mousedown', e => {
      isDown = true;
      track.classList.add('grabbing');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('grabbing'); });
    track.addEventListener('mouseup', () => { isDown = false; track.classList.remove('grabbing'); });
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  /* ── Wishlist toggle ─────────────────────────────────── */
  document.querySelectorAll('.pkg-wishlist').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('liked'));
  });

  /* ── Hero search form ────────────────────────────────── */
  document.getElementById('heroSearchForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const dest   = document.getElementById('searchDest')?.value   || '';
    const cat    = document.getElementById('searchCat')?.value    || '';
    const budget = document.getElementById('searchBudget')?.value || '';
    const params = new URLSearchParams();
    if (dest)   params.set('destination', dest);
    if (cat)    params.set('category', cat);
    if (budget) params.set('budget', budget);
    window.location.href = `find-packages.html?${params.toString()}`;
  });

  /* ── Active nav link ─────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Newsletter form ─────────────────────────────────── */
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Subscribed!';
    btn.style.background = 'var(--primary-400)';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      e.target.reset();
    }, 3000);
  });

  /* ── Smooth anchor scroll ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

/* ── CSS keyframe for card filter ───────────────────────── */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

/* ════════════════════════════════════════════════
   DETAIL DRAWER
════════════════════════════════════════════════ */
(function initDrawer() {
  const drawer   = document.getElementById('detailDrawer');
  if (!drawer) return;
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerClose');
  const imgEl    = document.getElementById('drawerImg');
  const badgeEl  = document.getElementById('drawerBadge');
  const titleEl  = document.getElementById('drawerTitle');
  const locEl    = document.getElementById('drawerLoc');
  const chipsEl  = document.getElementById('drawerChips');
  const descEl   = document.getElementById('drawerDesc');
  const hlsEl    = document.getElementById('drawerHighlights');
  const priceEl  = document.getElementById('drawerPrice');

  function openDrawer(data) {
    imgEl.src = data.img || '';
    imgEl.alt = data.title || '';
    badgeEl.textContent = data.badge || 'Explore';
    titleEl.textContent = data.title || '';
    locEl.textContent   = data.location || '';
    descEl.textContent  = data.desc || '';
    priceEl.textContent = data.price || '—';

    chipsEl.innerHTML = '';
    const pin = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    const mtn = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 17l4-8 4 4 3-6 4 10"/></svg>';
    if (data.duration)   chipsEl.innerHTML += `<span class="drawer-chip green">${pin}${data.duration}</span>`;
    if (data.difficulty) chipsEl.innerHTML += `<span class="drawer-chip amber">${mtn}${data.difficulty}</span>`;

    hlsEl.innerHTML = '';
    if (data.highlights) {
      data.highlights.split('|').forEach(h => {
        hlsEl.innerHTML += `<div class="drawer-hl"><div class="drawer-hl-dot"></div><span>${h.trim()}</span></div>`;
      });
    }

    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { if (imgEl) imgEl.src = ''; }, 440);
  }

  document.querySelectorAll('[data-drawer]').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      openDrawer(el.dataset);
    });
    el.style.cursor = 'pointer';
  });

  backdrop?.addEventListener('click', closeDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
})();

/* ════════════════════════════════════════════════
   SIDEBAR FILTER (find-packages.html)
════════════════════════════════════════════════ */
(function initFilters() {
  const checkboxes  = document.querySelectorAll('.filter-check input[data-filter]');
  const cards       = document.querySelectorAll('.pkg-card[data-filter-cat]');
  const countEl     = document.querySelector('.results-count strong');
  const budgetRange = document.getElementById('budgetRange');
  const resetBtn    = document.querySelector('.filter-sidebar .btn-outline');

  if (!cards.length) return;

  function getActive(type) {
    const vals = [];
    checkboxes.forEach(cb => {
      if (cb.dataset.filter === type && cb.checked) vals.push(cb.dataset.value);
    });
    return vals;
  }

  function applyFilters() {
    const cats   = getActive('cat');
    const durs   = getActive('duration');
    const states = getActive('state');
    const diffs  = getActive('difficulty');
    const maxBud = budgetRange ? parseInt(budgetRange.value) : 999999;

    let shown = 0;
    cards.forEach(card => {
      const ok =
        (!cats.length   || cats.includes(card.dataset.filterCat))       &&
        (!durs.length   || durs.includes(card.dataset.filterDuration))   &&
        (!states.length || states.includes(card.dataset.filterState))    &&
        (!diffs.length  || diffs.includes(card.dataset.filterDifficulty))&&
        parseInt(card.dataset.filterPrice || '0') <= maxBud;

      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });

    if (countEl) countEl.textContent = shown + ' trip' + (shown !== 1 ? 's' : '');
  }

  checkboxes.forEach(cb => cb.addEventListener('change', applyFilters));
  budgetRange?.addEventListener('input', applyFilters);

  resetBtn?.addEventListener('click', () => {
    checkboxes.forEach(cb => { cb.checked = false; });
    if (budgetRange) {
      budgetRange.value = budgetRange.max;
      const bv = document.getElementById('budgetVal');
      if (bv) bv.textContent = '₹' + Number(budgetRange.max).toLocaleString('en-IN');
    }
    applyFilters();
  });
})();

/* ════════════════════════════════════════════════
   URL PARAMS → FILTER (find-packages.html)
   Reads ?destination=Gokarna&category=Sunrise+Treks&budget=Under+₹500
   and pre-ticks the matching filter checkboxes, then applies.
════════════════════════════════════════════════ */
(function applyUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  if (!params.toString()) return;

  const dest   = params.get('destination') || '';
  const cat    = params.get('category')    || '';
  const budget = params.get('budget')      || '';

  // Destination → state filter value
  const stateMap = {
    coorg:'karnataka', chikmagalur:'karnataka', dandeli:'karnataka',
    gokarna:'karnataka', kodachadri:'karnataka', hampi:'karnataka', sakleshpur:'karnataka',
    wayanad:'kerala', munnar:'kerala', alleppey:'kerala', varkala:'kerala',
    ooty:'tamilnadu', kodaikanal:'tamilnadu', kanyakumari:'tamilnadu', yercaud:'tamilnadu',
    dubai:'international', bhutan:'international'
  };

  // Category label → cat filter value
  const catMap = {
    'sunrise treks':'sunrise', 'backpacking trips':'backpacking',
    'two day treks':'twoday',  'one day trips':'oneday',
    'weekend getaways':'twoday','women trips':'women',
    'international':'international','water sports':'watersports'
  };

  // Budget label → max price number
  const budgetMap = {
    'under ₹500': 500,
    '₹500 – ₹2,000': 2000,
    '₹2,000 – ₹6,000': 6000,
    'above ₹6,000': 57000
  };

  const stateVal  = stateMap[dest.toLowerCase().trim()]   || '';
  const catVal    = catMap[cat.toLowerCase().trim()]      || '';
  const budgetMax = budgetMap[budget.toLowerCase().trim()] || 0;

  // Tick the right checkboxes
  document.querySelectorAll('.filter-check input[data-filter]').forEach(cb => {
    if (stateVal && cb.dataset.filter === 'state' && cb.dataset.value === stateVal) cb.checked = true;
    if (catVal   && cb.dataset.filter === 'cat'   && cb.dataset.value === catVal)   cb.checked = true;
  });

  // Set budget slider
  if (budgetMax) {
    const range = document.getElementById('budgetRange');
    if (range) {
      range.value = budgetMax;
      const bv = document.getElementById('budgetVal');
      if (bv) bv.textContent = '₹' + Number(budgetMax).toLocaleString('en-IN');
    }
  }

  // Trigger filter — wait for DOM to be fully settled
  if (stateVal || catVal || budgetMax) {
    setTimeout(() => {
      document.querySelector('.filter-check input[data-filter]')?.dispatchEvent(new Event('change'));
    }, 80);
  }

  // Update results heading to show what was searched
  const countEl = document.querySelector('.results-count');
  if (countEl && (dest || cat)) {
    const label = [dest, cat].filter(Boolean).join(' · ');
    countEl.innerHTML = `Showing results for <strong>${label}</strong>`;
  }
})();
