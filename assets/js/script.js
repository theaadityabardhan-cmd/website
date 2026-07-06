/**
 * Global JavaScript - Aaditya Bardhan Portfolio
 * Vanilla JS implementation of animations, responsive navbar, and interactive effects.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollEffects();
  initScrollReveal();
  initCardTiltEffect();
  initCursorGlow();
  initSmoothScroll();
  initMechanicalBackground();
});

/**
 * 1. Mobile Menu Toggle & Active Navbar State
 */
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  // Mobile Hamburger Toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Active Navbar Highlight based on Current Page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * 2. Header Shadow on Scroll
 */
function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/**
 * 3. Scroll Reveal Animation using IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Keep active once revealed
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 4. Card Hover Tilt Effect (3D Perspective)
 */
function initCardTiltEffect() {
  const tiltCards = document.querySelectorAll('.card-metal, .project-card, .achievement-card, .interest-card');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within card
      const y = e.clientY - rect.top;  // y position within card
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -6; // Max 6 deg rotation
      const rotateY = ((x - centerX) / centerX) * 6;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0deg)';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    });
  });
}

/**
 * 5. Professional Cursor Glow Effect
 */
function initCursorGlow() {
  // Only enable on desktop screens
  if (window.innerWidth < 992) return;

  let glowEl = document.querySelector('.cursor-glow');
  if (!glowEl) {
    glowEl = document.createElement('div');
    glowEl.className = 'cursor-glow';
    document.body.appendChild(glowEl);
  }

  document.addEventListener('mousemove', (e) => {
    glowEl.style.left = `${e.clientX}px`;
    glowEl.style.top = `${e.clientY}px`;
    glowEl.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    glowEl.style.opacity = '0';
  });
}

/**
 * 6. Smooth Scrolling for Same-Page Links
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerOffset = 90;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

/**
 * Hero Typing Effect Helper (Can be invoked from page-specific scripts)
 */
function runTypingEffect(elementId, wordsArray, typeSpeed = 80, eraseSpeed = 40, delayBetween = 2000) {
  const el = document.getElementById(elementId);
  if (!el) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = wordsArray[wordIndex];
    
    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? eraseSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = delayBetween;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % wordsArray.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  type();
}

/**
 * 7. Dynamic Mechanical Motion Background (Scroll-Reactive & Mouse Parallax)
 */
function initMechanicalBackground() {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  let latestScrollY = window.scrollY;
  let ticking = false;

  function updateMechanicalMotion() {
    const y = latestScrollY;

    // Standardized cinematic variables
    root.style.setProperty("--scroll-gear-rotation", `${y * 0.12}deg`);
    root.style.setProperty("--scroll-small-gear-rotation", `${y * -0.2}deg`);
    root.style.setProperty("--scroll-roller-rotation", `${y * 0.08}deg`);
    root.style.setProperty("--scroll-grid-shift", `${(y * 0.05) % 100}px`);
    root.style.setProperty("--scroll-machine-shift", `${y * -0.03}px`);
    root.style.setProperty("--scroll-conveyor-shift", `${(y * -0.05) % 200}px`);

    // Active CSS variable aliases from :root
    root.style.setProperty("--gear-rotate-main", `${y * 0.12}deg`);
    root.style.setProperty("--gear-rotate-small", `${y * -0.2}deg`);
    root.style.setProperty("--arm-angle", `${y * 0.08}deg`);
    root.style.setProperty("--conveyor-shift", `${(y * -0.05) % 200}px`);

    // Backward-compatible variable aliases
    root.style.setProperty("--gear-rotation", `${y * 0.12}deg`);
    root.style.setProperty("--small-gear-rotation", `${y * -0.2}deg`);
    root.style.setProperty("--roller-rotation", `${y * 0.08}deg`);
    root.style.setProperty("--grid-shift", `${(y * 0.05) % 100}px`);

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    latestScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(updateMechanicalMotion);
      ticking = true;
    }
  }, { passive: true });

  // Subtle mouse movement parallax on desktop only
  if (window.innerWidth > 768) {
    window.addEventListener("mousemove", (e) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const offsetX = (e.clientX - centerX) * 0.02;
      const offsetY = (e.clientY - centerY) * 0.02;
      
      root.style.setProperty("--mouse-x", `${offsetX}px`);
      root.style.setProperty("--mouse-y", `${offsetY}px`);

      // Keep legacy direct transform functional if present
      const assembly = document.querySelector(".machine-assembly");
      if (assembly) {
        assembly.style.transform = `translateY(calc(-50% + ${offsetY}px)) translateX(${offsetX}px)`;
      }
    }, { passive: true });
  }
}

