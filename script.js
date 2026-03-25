/**
 * SADAAN E-Commerce – script.js
 * Functional JS: countdown timer, tab switching, dropdown nav, search interaction
 */

/* =============================================
   COUNTDOWN TIMER – "Deal Of The Day"
   Target: 5 days from page load
   ============================================= */
(function initCountdown() {
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 5);

  const elDays  = document.getElementById('timer-days');
  const elHours = document.getElementById('timer-hours');
  const elMins  = document.getElementById('timer-mins');
  const elSecs  = document.getElementById('timer-secs');

  if (!elDays || !elHours || !elMins || !elSecs) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = Date.now();
    const diff = deadline - now;

    if (diff <= 0) {
      elDays.textContent = elHours.textContent = elMins.textContent = elSecs.textContent = '00';
      clearInterval(timerInterval);
      return;
    }

    const totalSecs = Math.floor(diff / 1000);
    const days  = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins  = Math.floor((totalSecs % 3600) / 60);
    const secs  = totalSecs % 60;

    // Animate flip on change
    [
      [elDays, pad(days)],
      [elHours, pad(hours)],
      [elMins, pad(mins)],
      [elSecs, pad(secs)],
    ].forEach(([el, val]) => {
      if (el.textContent !== val) {
        el.classList.remove('flip');
        void el.offsetWidth; // reflow
        el.classList.add('flip');
        el.textContent = val;
      }
    });
  }

  tick();
  const timerInterval = setInterval(tick, 1000);
})();


/* =============================================
   PRODUCT TABS – New Arrivals / Trending / Top Rated
   ============================================= */
(function initTabs() {
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabPanels  = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => {
        b.classList.remove('tab-btn--active');
        b.setAttribute('aria-selected', 'false');
      });

      tabPanels.forEach(panel => {
        panel.classList.remove('tab-content--active');
        panel.hidden = true;
      });

      btn.classList.add('tab-btn--active');
      btn.setAttribute('aria-selected', 'true');

      const activePanel = document.getElementById(`tab-panel-${target}`);
      if (activePanel) {
        activePanel.classList.add('tab-content--active');
        activePanel.hidden = false;
      }
    });
  });
})();


/* =============================================
   NAVIGATION DROPDOWN – keyboard + mouse support
   ============================================= */
(function initDropdown() {
  const dropdownParents = document.querySelectorAll('.has-dropdown');

  dropdownParents.forEach(parent => {
    const trigger = parent.querySelector('.lower-nav__link');
    const menu    = parent.querySelector('.dropdown-menu');

    if (!trigger || !menu) return;

    // Support keyboard
    trigger.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        menu.style.display = isOpen ? 'none' : 'block';
      }
      if (e.key === 'Escape') {
        trigger.setAttribute('aria-expanded', 'false');
        menu.style.display = 'none';
        trigger.focus();
      }
    });

    // Reset aria on mouse enter/leave
    parent.addEventListener('mouseenter', () => trigger.setAttribute('aria-expanded', 'true'));
    parent.addEventListener('mouseleave', () => trigger.setAttribute('aria-expanded', 'false'));
  });
})();


/* =============================================
   SEARCH FORM – focus, expand, and demo suggestion
   ============================================= */
(function initSearch() {
  const form  = document.getElementById('search-form');
  const input = document.getElementById('search-input');
  if (!form || !input) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const query = input.value.trim();
    if (query) {
      // In a real app you'd navigate or fetch results
      console.info('[SADAAN] Search query:', query);
      input.value = '';
      input.placeholder = `Searching for "${query}"…`;
      setTimeout(() => { input.placeholder = 'Find your product here...'; }, 2000);
    }
  });
})();


/* =============================================
   CART & WISHLIST BUTTONS – add visual feedback
   ============================================= */
(function initCartWishlist() {
  const cartBtn    = document.getElementById('cart-btn');
  const wishlistBtn = document.getElementById('wishlist-btn');
  const dealCartBtn = document.getElementById('deal-cart-btn');

  function pulse(el) {
    el.style.transform = 'scale(1.2)';
    el.style.transition = 'transform 0.15s ease';
    setTimeout(() => { el.style.transform = ''; }, 200);
  }

  if (cartBtn) {
    cartBtn.addEventListener('click', e => {
      e.preventDefault();
      const badge = cartBtn.querySelector('.badge');
      if (badge) {
        badge.textContent = String(parseInt(badge.textContent, 10) + 1);
        pulse(badge);
      }
    });
  }

  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', e => {
      e.preventDefault();
      const badge = wishlistBtn.querySelector('.badge');
      if (badge) {
        badge.textContent = String(parseInt(badge.textContent, 10) + 1);
        pulse(badge);
      }
    });
  }

  if (dealCartBtn) {
    dealCartBtn.addEventListener('click', e => {
      e.preventDefault();
      const badge = cartBtn ? cartBtn.querySelector('.badge') : null;
      if (badge) {
        badge.textContent = String(parseInt(badge.textContent, 10) + 1);
        pulse(badge);
        dealCartBtn.textContent = '✓ Added to Cart';
        dealCartBtn.style.background = '#4caf50';
        setTimeout(() => {
          dealCartBtn.textContent = 'Add To Cart';
          dealCartBtn.style.background = '';
        }, 1800);
      }
    });
  }
})();


/* =============================================
   PRODUCT CARD ACTION BUTTONS
   ============================================= */
(function initProductActions() {
  const wishlistBtns = document.querySelectorAll('.product-card__action-btn[aria-label="Add to wishlist"]');
  const wishlistBadge = document.querySelector('#wishlist-btn .badge');

  wishlistBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '♥';
      btn.style.color = '#e53935';
      if (wishlistBadge) {
        wishlistBadge.textContent = String(parseInt(wishlistBadge.textContent, 10) + 1);
      }
    });
  });
})();


/* =============================================
   SCROLL REVEAL – lightweight intersection observer
   ============================================= */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.category-card, .product-card, .blog-card, .deal-card, .testimonial-box, .summer-banner, .services-box'
  );

  const style = document.createElement('style');
  style.textContent = `
    .reveal-hidden { opacity: 0; transform: translateY(28px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .reveal-visible { opacity: 1 !important; transform: none !important; }
  `;
  document.head.appendChild(style);

  targets.forEach(el => el.classList.add('reveal-hidden'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();


/* =============================================
   TIMER FLIP ANIMATION KEYFRAMES (injected once)
   ============================================= */
(function injectTimerAnimation() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes flipDown {
      0%   { transform: rotateX(-40deg); opacity: 0.4; }
      100% { transform: rotateX(0deg);  opacity: 1; }
    }
    .timer-box__value.flip {
      animation: flipDown 0.35s ease;
    }
  `;
  document.head.appendChild(style);
})();


/* =============================================
   HERO SLIDER
   ============================================= */
(function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.slider-btn--prev');
  const nextBtn = document.querySelector('.slider-btn--next');
  
  if (slides.length === 0) return;

  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('slide--active');
    dots[currentSlide].classList.remove('dot--active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('slide--active');
    dots[currentSlide].classList.add('dot--active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // Auto-play timer
  function startSlider() {
    slideInterval = setInterval(nextSlide, 5000); // Changes every 5 seconds
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startSlider();
  }

  // Event Listeners
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval(); // Reset timer if user manually clicks
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetInterval();
    });
  });

  startSlider();
})();