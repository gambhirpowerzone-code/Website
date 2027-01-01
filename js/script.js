/* ============================================================
   Gambhir Power Zone — Scripts
   ============================================================ */

(function () {
  'use strict';

  /* ==========================================================
     GOOGLE SHEETS INTEGRATION
     ----------------------------------------------------------
     REPLACE the URL below with your deployed Google Apps Script
     web-app URL (ends in /exec). See SETUP.md for instructions.
     ========================================================== */
  var SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzkUKhlBB6-1y5u1-7fz6TOwujYPeS7b7YsF4gofWky14HszRMfldtLGhHN_ZkACdu7NQ/exec';

  /* ----- DOM refs ----- */
  var menuToggle   = document.querySelector('.menu-toggle');
  var navLinks     = document.querySelector('.nav-links');
  var contactForm  = document.getElementById('contact-form');
  var submitBtn    = document.getElementById('submit-btn');
  var formFeedback = document.getElementById('form-feedback');

  /* ----- Copyright year ----- */
  var yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Mobile nav toggle ----- */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      navLinks.classList.toggle('open');
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----- Nav scroll shadow ----- */
  var navbar = document.querySelector('.navbar');
  var scrollTimeout;
  window.addEventListener('scroll', function () {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(function () {
        if (window.scrollY > 20) {
          navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,.3)';
        } else {
          navbar.style.boxShadow = '';
        }
        scrollTimeout = null;
      }, 50);
    }
  }, { passive: true });

  /* ----- Smooth scroll for hash links (non-form) ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return; // logo home link
      e.preventDefault();
      var target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ==========================================================
     CONTACT FORM — Validate & submit to Google Sheets
     ========================================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      // Validate
      var name    = document.getElementById('name').value.trim();
      var phone   = document.getElementById('phone').value.trim();
      var service = document.getElementById('service').value;
      var message = document.getElementById('message').value.trim();
      var valid   = true;

      if (!name) {
        showError('name', 'Please enter your name.');
        valid = false;
      }
      if (!phone) {
        showError('phone', 'Please enter your phone number.');
        valid = false;
      } else if (!/^[+]?[\d\s()-]{7,15}$/.test(phone)) {
        showError('phone', 'Please enter a valid phone number.');
        valid = false;
      }

      if (!valid) return;

      // Submit
      setLoading(true);
      hideFeedback();

      var payload = {
        name:    name,
        phone:   phone,
        service: service || 'Not specified',
        message: message || '(no message)'
      };

      fetch(SHEETS_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      })
      .then(function () {
        // no-cors means we can't read the response, but the POST still goes through
        showFeedback('success', '✓  Thank you! Your enquiry has been sent. We will contact you shortly.');
        contactForm.reset();
      })
      .catch(function () {
        showFeedback('error', 'Something went wrong. Please try again or call us at 9810002201.');
      })
      .finally(function () {
        setLoading(false);
      });
    });
  }

  /* ----- Helpers ----- */
  function showError(fieldId, msg) {
    var input = document.getElementById(fieldId);
    var errEl = document.getElementById(fieldId + '-error');
    if (input) input.classList.add('input-error');
    if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
  }

  function clearErrors() {
    document.querySelectorAll('.input-error').forEach(function (el) {
      el.classList.remove('input-error');
    });
    document.querySelectorAll('.form-error').forEach(function (el) {
      el.style.display = 'none';
      el.textContent = '';
    });
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    if (loading) {
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
    } else {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  }

  function showFeedback(type, msg) {
    if (!formFeedback) return;
    formFeedback.className = 'form-feedback ' + type;
    formFeedback.textContent = msg;
  }

  function hideFeedback() {
    if (!formFeedback) return;
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';
  }

})();
