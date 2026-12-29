(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------
     Theme Toggle (Light / Dark with localStorage persistence)
     ------------------------------------------------------------------ */
  var themeBtn = document.getElementById('theme-toggle-btn');

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) {
      var nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeBtn.setAttribute('aria-label', nextLabel);
      themeBtn.setAttribute('title', nextLabel);
    }
    try {
      localStorage.setItem('pk-theme', theme);
    } catch (e) {}
  }

  applyTheme(getTheme());

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------
     Print / Save as PDF
     ------------------------------------------------------------------ */
  var printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  /* ------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------ */
  var menuBtn = document.getElementById('mobile-menu-btn');
  var siteNav = document.getElementById('site-nav');

  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------
     Click-to-Copy Contact Chips + Toast Feedback
     ------------------------------------------------------------------ */
  var toastEl = document.getElementById('copy-toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.querySelectorAll('.copy-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var label = btn.getAttribute('data-label') || 'Copied';
      if (!value) return;

      copyText(value).then(function () {
        btn.classList.add('is-copied');
        showToast(label + ' copied: ' + value);
        setTimeout(function () {
          btn.classList.remove('is-copied');
        }, 1600);
      }).catch(function () {
        showToast('Could not copy ' + label.toLowerCase());
      });
    });
  });

  /* ------------------------------------------------------------------
     Scroll-Spy for Active Section Link
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[data-section]'));
  var trackedSections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute('data-section'));
    })
    .filter(Boolean);

  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      var active = Boolean(sectionId) && link.getAttribute('data-section') === sectionId;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateScrollSpy() {
    if (!trackedSections.length) return;
    var scrollPos = window.scrollY + 120;
    var nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (nearBottom) {
      setActiveNav(trackedSections[trackedSections.length - 1].id);
      return;
    }

    var currentId = null;
    for (var i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].offsetTop <= scrollPos) {
        currentId = trackedSections[i].id;
      }
    }
    setActiveNav(currentId);
  }

  var spyTicking = false;
  window.addEventListener('scroll', function () {
    if (!spyTicking) {
      window.requestAnimationFrame(function () {
        updateScrollSpy();
        spyTicking = false;
      });
      spyTicking = true;
    }
  }, { passive: true });
  updateScrollSpy();

  /* ------------------------------------------------------------------
     Subtle Scroll-Reveal Entrance
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
