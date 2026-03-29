/**
 * Munts Technologies — Main JavaScript
 * Minimal, purposeful: smooth scroll, mobile nav, scroll animations, header state.
 */
(function () {
  'use strict';

  // ---------- DOM REFERENCES ----------
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  // ---------- HEADER SCROLL STATE ----------
  let lastScroll = 0;
  const SCROLL_THRESHOLD = 40;

  function updateHeader() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ---------- MOBILE NAVIGATION ----------
  function toggleMobileNav() {
    const isOpen = mobileToggle.classList.toggle('active');
    mainNav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileNav() {
    mobileToggle.classList.remove('active');
    mainNav.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileNav);
  }

  // Close mobile nav when a link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  // Close on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
      closeMobileNav();
    }
  });

  // ---------- SMOOTH SCROLL (progressive enhancement over CSS) ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = parseInt(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--header-height')
        ) || 72;
        var offsetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // ---------- SCROLL-TRIGGERED ANIMATIONS ----------
  // Only run if IntersectionObserver is supported and reduced motion is not preferred
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    // Elements to animate on scroll
    var animateTargets = [
      { selector: '.section-header', className: 'fade-in' },
      { selector: '.services-grid', className: 'fade-in-stagger' },
      { selector: '.products-grid', className: 'fade-in-stagger' },
      { selector: '.resources-grid', className: 'fade-in-stagger' },
      { selector: '.about-grid', className: 'fade-in' },
      { selector: '.tools-content', className: 'fade-in' },
      { selector: '.contact-content', className: 'fade-in' },
      { selector: '.hero-content', className: 'fade-in' }
    ];

    // Add animation classes
    animateTargets.forEach(function (config) {
      document.querySelectorAll(config.selector).forEach(function (el) {
        el.classList.add(config.className);
      });
    });

    // Create observer
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
      }
    );

    // Observe all animated elements
    document.querySelectorAll('.fade-in, .fade-in-stagger').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---------- ACTIVE NAV HIGHLIGHTING ----------
  var sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    var scrollY = window.scrollY || window.pageYOffset;
    var headerHeight = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--header-height')
    ) || 72;

    sections.forEach(function (section) {
      var top = section.offsetTop - headerHeight - 100;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

})();
