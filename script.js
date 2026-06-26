/* =============================================
   BLACK BUCK'S CAFE — script.js
   ============================================= */

'use strict';

/* ---- Menu Data ---- */
const menuData = {
  coffee: [
    { name: 'Classic Espresso', desc: 'Pure, bold, and unapologetic. A double shot of our signature blend.', price: '₹80', img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80', tag: 'Best Seller', alt: 'Classic espresso shot' },
    { name: 'Cappuccino', desc: 'Velvety steamed milk layered over rich espresso. The café classic.', price: '₹120', img: 'https://images.unsplash.com/photo-1572286258217-215cf8e95f97?w=400&q=80', tag: 'Popular', alt: 'Creamy cappuccino' },
    { name: 'Caramel Latte', desc: 'Smooth espresso with caramel drizzle and silky steamed milk.', price: '₹150', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', tag: 'Fan Fave', alt: 'Caramel latte' },
    { name: 'Cold Brew', desc: 'Steeped 16 hours for a low-acid, incredibly smooth cold coffee.', price: '₹140', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80', tag: 'New', alt: 'Cold brew coffee' },
  ],
  burgers: [
    { name: 'Black Buck Burger', desc: 'Double patty, aged cheddar, caramelised onions, and house sauce.', price: '₹220', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', tag: 'Signature', alt: 'Black Buck signature burger' },
    { name: 'Crispy Chicken', desc: 'Golden-fried chicken breast with slaw and sriracha mayo.', price: '₹190', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80', tag: 'Popular', alt: 'Crispy chicken burger' },
    { name: 'Veggie Delight', desc: 'Hearty black bean patty with avocado, lettuce, and chipotle.', price: '₹170', img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80', tag: 'Veg', alt: 'Veggie burger' },
    { name: 'Mushroom Melt', desc: 'Portobello mushroom, gruyère, and truffle aioli on brioche.', price: '₹200', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', tag: 'Chef Pick', alt: 'Mushroom burger' },
  ],
  pizza: [
    { name: 'Margherita Classic', desc: 'San Marzano tomatoes, fresh mozzarella, and fragrant basil.', price: '₹280', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', tag: 'Classic', alt: 'Margherita pizza' },
    { name: 'BBQ Chicken', desc: 'Smoky BBQ base, grilled chicken, red onion, and coriander.', price: '₹340', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', tag: 'Best Seller', alt: 'BBQ chicken pizza' },
    { name: 'Pesto Veggie', desc: 'Basil pesto, roasted vegetables, goat cheese, and pine nuts.', price: '₹300', img: 'https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=400&q=80', tag: 'Veg', alt: 'Pesto vegetarian pizza' },
    { name: 'Four Cheese', desc: 'Mozzarella, cheddar, parmesan, and gorgonzola on a cream base.', price: '₹360', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', tag: 'Indulgent', alt: 'Four cheese pizza' },
  ],
  sandwiches: [
    { name: 'Club Sandwich', desc: 'Triple-layer with chicken, bacon, egg, and crisp lettuce.', price: '₹160', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80', tag: 'Classic', alt: 'Club sandwich' },
    { name: 'Caprese Panini', desc: 'Fresh mozzarella, tomato, pesto, and balsamic glaze, pressed warm.', price: '₹150', img: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=400&q=80', tag: 'Veg', alt: 'Caprese panini' },
    { name: 'Grilled Chicken', desc: 'Herb-marinated chicken breast with avocado and chipotle mayo.', price: '₹180', img: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80', tag: 'Popular', alt: 'Grilled chicken sandwich' },
    { name: 'BLT Bagel', desc: 'Crispy bacon, romaine, heirloom tomato, and cream cheese.', price: '₹140', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&q=80', tag: 'Brunch', alt: 'BLT bagel' },
  ],
  snacks: [
    { name: 'Loaded Fries', desc: 'Thick-cut fries with cheddar, jalapeños, and sour cream.', price: '₹120', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', tag: 'Popular', alt: 'Loaded fries' },
    { name: 'Chicken Wings', desc: '6-piece wings with your choice of buffalo, BBQ, or honey garlic.', price: '₹180', img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80', tag: 'Sharing', alt: 'Chicken wings' },
    { name: 'Onion Rings', desc: 'Beer-battered rings, golden-fried with smoky dipping sauce.', price: '₹90', img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80', tag: '', alt: 'Crispy onion rings' },
    { name: 'Mozzarella Sticks', desc: 'Crunchy coating, gooey mozzarella centre, marinara on the side.', price: '₹110', img: 'https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=400&q=80', tag: 'Veg', alt: 'Mozzarella sticks' },
  ],
  beverages: [
    { name: 'Mango Cooler', desc: 'Fresh mango, mint, lime, and a hint of chilli — utterly refreshing.', price: '₹90', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', tag: 'Seasonal', alt: 'Mango cooler drink' },
    { name: 'Classic Lemonade', desc: 'Hand-squeezed lemons, cane sugar, and sparkling water.', price: '₹80', img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80', tag: '', alt: 'Classic lemonade' },
    { name: 'Berry Blast', desc: 'Strawberry, blueberry, and raspberry blended with coconut water.', price: '₹110', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80', tag: 'Healthy', alt: 'Berry smoothie' },
    { name: 'Iced Mocha', desc: 'Cold espresso, chocolate, milk, and crushed ice. The perfect pick-me-up.', price: '₹130', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80', tag: 'Popular', alt: 'Iced mocha drink' },
  ],
};

/* ---- Reviews Data ---- */
const reviewsData = [
  { name: 'Priya S.', rating: 5, text: 'Absolutely love this place! The cappuccino is the best I have had in Pimpri-Chinchwad. The ambience is cozy and the staff are so warm.', date: '2 weeks ago', emoji: '😊' },
  { name: 'Rahul M.', rating: 4, text: 'Great food, lovely vibe. The Black Buck burger is a must-try. Will definitely be coming back with the whole family.', date: '1 month ago', emoji: '😄' },
  { name: 'Sneha P.', rating: 5, text: 'Perfect cafe for working remotely. Fast WiFi, comfortable seating, and the cold brew keeps me going all afternoon!', date: '3 weeks ago', emoji: '💻' },
  { name: 'Vikram D.', rating: 4, text: 'Visited on a weekend and the place was buzzing. Food came quickly and was piping hot. The pizza is phenomenal.', date: '5 days ago', emoji: '🍕' },
  { name: 'Ananya R.', rating: 5, text: 'Had a birthday gathering here and they made it so special. Lovely decor, excellent food, and very attentive service throughout.', date: '1 week ago', emoji: '🎂' },
  { name: 'Karan T.', rating: 4, text: 'The caramel latte is my new obsession. Really clean and stylish cafe with a great playlist. Highly recommend!', date: '2 months ago', emoji: '☕' },
];

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initScrollProgress();
  initNavbar();
  initScrollReveal();
  initMenuTabs();
  renderMenuItems('coffee');
  initReviews();
  initCounters();
  initParallax();
  initGallery();
  initFAQ();
  initContactForm();
  initBackToTop();
  initHamburger();
});

/* ---- Loader ---- */
function initLoader() {
  const loader = document.getElementById('loader');
  document.body.classList.add('loading');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 1200);
  });
}

/* ---- Custom Cursor ---- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    rafId = requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Scale on hover over interactive elements
  const interactives = document.querySelectorAll('a, button, .menu-card, .gallery-item, .insta-item, .faq-q, .tab-btn');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    });
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
    cancelAnimationFrame(rafId);
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
    animateFollower();
  });
}

/* ---- Scroll Progress ---- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = scrolled + '%';
  }, { passive: true });
}

/* ---- Navbar ---- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Smooth active link highlighting
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}

/* ---- Hamburger ---- */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });
  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    });
  });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Respect --delay if set on element
        const delay = entry.target.style.getPropertyValue('--delay') || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

/* ---- Menu Tabs & Rendering ---- */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderMenuItems(tab.dataset.tab);
    });
  });
}

function renderMenuItems(category) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  const items = menuData[category] || [];
  grid.innerHTML = items.map((item, i) => `
    <div class="menu-card" style="animation-delay:${i * 0.08}s" role="article" aria-label="${item.name}">
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.alt}" loading="lazy" />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">${item.price}</span>
          ${item.tag ? `<span class="menu-card-tag">${item.tag}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

/* ---- Reviews Carousel ---- */
function initReviews() {
  const track = document.getElementById('reviewsTrack');
  if (!track) return;
  const stars = (n) => '⭐'.repeat(n) + (n < 5 ? '☆'.repeat(5 - n) : '');
  const cardHTML = (r) => `
    <div class="review-card" role="article" aria-label="Review by ${r.name}">
      <div class="review-stars">${stars(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.emoji}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
      </div>
    </div>
  `;
  // Duplicate for seamless loop
  const allCards = [...reviewsData, ...reviewsData].map(cardHTML).join('');
  track.innerHTML = allCards;
}

/* ---- Counter Animation ---- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ---- Parallax ---- */
function initParallax() {
  const items = document.querySelectorAll('.parallax-bg');
  if (!items.length) return;
  // Disable on mobile for performance
  if (window.matchMedia('(max-width: 900px)').matches) return;

  window.addEventListener('scroll', () => {
    items.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      const offset = (rect.top / window.innerHeight) * 30;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
}

/* ---- Gallery Keyboard/Focus ---- */
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.querySelector('.gallery-overlay') && item.focus();
      }
    });
  });
}

/* ---- FAQ Accordion ---- */
function initFAQ() {
  const questions = document.querySelectorAll('.faq-q');
  questions.forEach(q => {
    q.addEventListener('click', () => {
      const isOpen = q.getAttribute('aria-expanded') === 'true';
      // Close all
      questions.forEach(other => {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.classList.remove('open');
      });
      // Toggle clicked
      if (!isOpen) {
        q.setAttribute('aria-expanded', 'true');
        q.nextElementSibling.classList.add('open');
      }
    });
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
      // Simple validation shake
      btn.style.animation = 'shake 0.4s ease';
      setTimeout(() => btn.style.animation = '', 400);
      return;
    }

    btn.classList.add('loading');
    // Simulate async submit
    setTimeout(() => {
      btn.classList.remove('loading');
      if (success) { success.classList.add('show'); }
      // Reset form fields
      ['name', 'email', 'phone', 'message'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      setTimeout(() => success && success.classList.remove('show'), 5000);
    }, 1800);
  });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- Add shake keyframe dynamically ---- */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }`;
document.head.appendChild(shakeStyle);
