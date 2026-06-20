/* ============================================================
   KryptonIX — Global JavaScript Engine
   Navigation, Scroll Reveal, Counters, Accordions, Animations
   ============================================================ */

(function () {
  'use strict';

  /* ── Scroll Progress Bar ── */
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ── Navbar Scroll State ── */
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile Nav Toggle ── */
  function initMobileNav() {
    const toggle  = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('nav-mobile');
    if (!toggle || !mobileMenu) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        toggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Scroll Reveal ── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, +delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    elements.forEach((el, i) => {
      if (!el.dataset.delay) {
        el.dataset.delay = (i % 6) * 80;
      }
      observer.observe(el);
    });
  }

  /* ── Counter Animation ── */
  function animateCounter(el) {
    const target  = parseFloat(el.dataset.target || el.textContent);
    const suffix  = el.dataset.suffix || '';
    const prefix  = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 1800;
    const start    = performance.now();

    function update(ts) {
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = prefix + current.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  /* ── Accordion (FAQ) ── */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item    = trigger.closest('.accordion-item');
        const content = item.querySelector('.accordion-content');
        const isOpen  = trigger.getAttribute('aria-expanded') === 'true';

        // Close all
        document.querySelectorAll('.accordion-trigger').forEach(t => {
          const c = t.closest('.accordion-item').querySelector('.accordion-content');
          t.setAttribute('aria-expanded', 'false');
          c.classList.remove('open');
        });

        // Open clicked (if was closed)
        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          content.classList.add('open');
        }
      });
    });
  }

  /* ── Active Nav Link on Scroll ── */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
  }

  /* ── Trusted By Ticker ── */
  function initTicker() {
    const track = document.querySelector('.trusted-logo-track');
    if (!track) return;
    // Clone items for seamless loop
    const items = Array.from(track.children);
    items.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    let pos = 0;
    const speed = 0.5; // px per frame
    function animate() {
      pos -= speed;
      const totalWidth = track.scrollWidth / 2;
      if (Math.abs(pos) >= totalWidth) pos = 0;
      track.style.transform = `translateX(${pos}px)`;
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ── Form Submission (demo) ── */
  function initForms() {
    document.querySelectorAll('form[data-form]').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
          btn.textContent = 'Message Sent!';
          btn.style.background = 'var(--color-success)';
          form.reset();
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
        }, 1500);
      });
    });
  }

  /* ── Typewriter Effect ── */
  function initTypewriter() {
    const el = document.querySelector('[data-typewriter]');
    if (!el) return;
    const words = el.dataset.typewriter.split('|');
    let wi = 0, ci = 0, deleting = false;

    function type() {
      const word = words[wi];
      if (deleting) {
        el.textContent = word.substring(0, --ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
        setTimeout(type, 60);
      } else {
        el.textContent = word.substring(0, ++ci);
        if (ci === word.length) {
          deleting = true;
          setTimeout(type, 2000);
        } else {
          setTimeout(type, 80);
        }
      }
    }
    setTimeout(type, 800);
  }

  /* ── Hero Image Sequence — Auto-Play on Load ── */
  function initHeroSequence() {
    const canvas = document.getElementById('hero-sequence-canvas');
    const hero   = document.getElementById('hero');
    if (!canvas || !hero) return;

    const ctx        = canvas.getContext('2d', { alpha: true, willReadFrequently: false });
    const frameCount = 240;
    const images     = new Array(frameCount);
    const DPR        = window.devicePixelRatio || 1;

    let frameIndex  = 0;
    let rafId       = null;
    let loadedCount = 0;
    let started     = false;

    /* ── always high-quality interpolation ── */
    function setCtxQuality() {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }

    const frameSrc = i =>
      `assets/images/hero-sequence/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;

    /* ── resize canvas buffer = CSS pixels × DPR ── */
    function resizeCanvas() {
      const r = canvas.getBoundingClientRect();
      canvas.width  = Math.round(r.width  * DPR);
      canvas.height = Math.round(r.height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      setCtxQuality();
    }

    /* ── draw one frame, cover-fit + 1.15× zoom for cinematic feel ── */
    function drawFrame(idx) {
      const img = images[idx];
      if (!img || !img.complete || !img.naturalWidth) return;

      const cw   = canvas.width  / DPR;
      const ch   = canvas.height / DPR;
      const iw   = img.naturalWidth;
      const ih   = img.naturalHeight;
      const ZOOM = 1.15;  // zoom in 15% — removes dead white space, subject fills frame

      const scale = Math.max(cw / iw, ch / ih) * ZOOM;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    /* ── native-rate animation loop — NO FPS throttle = full 60Hz ── */
    function animate() {
      drawFrame(frameIndex);
      frameIndex = (frameIndex + 1) % frameCount;
      rafId = requestAnimationFrame(animate);
    }

    /* ── start after 30 frames buffered so it's fluid from frame 1 ── */
    function tryStart() {
      if (started) return;
      if (loadedCount >= 30) {
        started = true;
        resizeCanvas();
        rafId = requestAnimationFrame(animate);
      }
    }

    /* ── preload all frames as fast as browser allows ── */
    for (let i = 0; i < frameCount; i++) {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { images[i] = im; loadedCount++; tryStart(); };
      im.src = frameSrc(i);
    }

    window.addEventListener('resize', () => { resizeCanvas(); drawFrame(frameIndex); });

    /* ── pause when hero out of view, resume when back ── */
    new IntersectionObserver(entries => {
      const visible = entries[0].isIntersecting;
      if (!visible && rafId) { cancelAnimationFrame(rafId); rafId = null; }
      else if (visible && started && !rafId) { rafId = requestAnimationFrame(animate); }
    }, { threshold: 0.05 }).observe(hero);
  }

  /* ── Smooth scroll for hash links ── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ── 3D Card Tilt Effect ── */
  function initCardTilt() {
    const TILT = 22; // max degrees
    const cards = document.querySelectorAll(
      '.service-card, .portfolio-card, .industry-card, .pricing-card, .testimonial-card, .card'
    );
    cards.forEach(card => {
      card.style.transition = 'transform 0.1s ease, box-shadow 0.2s ease';
      card.style.willChange = 'transform';

      card.addEventListener('mousemove', e => {
        const r   = card.getBoundingClientRect();
        const x   = e.clientX - r.left;
        const y   = e.clientY - r.top;
        const pX  = (x / r.width  - 0.5) * 2;   // -1 to +1
        const pY  = (y / r.height - 0.5) * 2;
        const rX  = (-pY * TILT).toFixed(2);
        const rY  = ( pX * TILT).toFixed(2);
        const gX  = (x / r.width  * 100).toFixed(1);
        const gY  = (y / r.height * 100).toFixed(1);
        card.style.transform   = `perspective(800px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.03,1.03,1.03)`;
        card.style.boxShadow   = `${-rY * 0.5}px ${rX * 0.5}px 32px rgba(42,36,32,0.18)`;
        // subtle shine overlay via background
        const shine = card.querySelector('.tilt-shine') || (() => {
          const s = document.createElement('div');
          s.className = 'tilt-shine';
          s.style.cssText = 'position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;transition:opacity 0.3s;';
          card.style.position = 'relative';
          card.appendChild(s);
          return s;
        })();
        shine.style.background = `radial-gradient(circle at ${gX}% ${gY}%, rgba(255,255,255,0.12) 0%, transparent 60%)`;
        shine.style.opacity    = '1';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
        card.style.boxShadow = '';
        const shine = card.querySelector('.tilt-shine');
        if (shine) shine.style.opacity = '0';
      });
    });
  }

  /* ── Hero Entrance Animation ── */
  function initHeroEntrance() {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;
    heroContent.style.animation = 'fadeInUp 0.8s var(--ease-out) both';
  }

  /* ── 3D Form Tilt on Focus ── */
  function initFormTilt() {
    const formCard = document.querySelector('.project-form-card');
    if (!formCard) return;

    const inputs = formCard.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('focus', (e) => {
        // Calculate tilt based on element position
        const rect = input.getBoundingClientRect();
        const cardRect = formCard.getBoundingClientRect();
        
        // Relative Y position from center of card (-1 to 1)
        const relativeY = ((rect.top - cardRect.top + rect.height/2) / cardRect.height) * 2 - 1;
        // Relative X position from center of card (-1 to 1)
        const relativeX = ((rect.left - cardRect.left + rect.width/2) / cardRect.width) * 2 - 1;
        
        // Apply slight tilt towards the focused input
        // Negative relativeY means it's at the top, so tilt X backwards (positive deg)
        const tiltX = relativeY * -5; 
        const tiltY = relativeX * 5;
        
        formCard.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        formCard.style.boxShadow = `0 30px 60px rgba(0,0,0,0.3)`;
      });
      
      input.addEventListener('blur', () => {
        // Only reset if no other input is focused
        setTimeout(() => {
          if (!formCard.contains(document.activeElement)) {
            formCard.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            formCard.style.boxShadow = '';
          }
        }, 10);
      });
    });
  }

  /* ── Video Loop Limiter ── */
  function initVideoLoop() {
    const video = document.getElementById('hero-bg-video');
    if (video) {
      let playCount = 0;
      video.addEventListener('ended', function() {
        playCount++;
        if (playCount < 2) {
          video.play();
        }
      });
    }
  }

  /* ── Init All ── */
  function init() {
    initScrollProgress();
    initNavbar();
    initMobileNav();
    initScrollReveal();
    initCounters();
    initAccordions();
    initActiveNav();
    initTicker();
    initForms();
    initTypewriter();
    initHeroSequence();
    initSmoothScroll();
    initHeroEntrance();
    initCardTilt();
    initVideoLoop();
    initFormTilt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
