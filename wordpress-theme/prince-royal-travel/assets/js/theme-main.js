(function () {
  'use strict';

  var cfg = window.prTravelConfig || {
    restUrl: '/wp-json/prince-royal/v1/inquiry',
    nonce: '',
    whatsappDigits: '37493365598',
    currencies: {
      USD: { symbol: '$', rate: 1 },
      AMD: { symbol: '֏', rate: 390 },
      EUR: { symbol: '€', rate: 0.92 },
      GBP: { symbol: '£', rate: 0.79 },
    },
  };

  function applyCurrency(code) {
    var entry = (cfg.currencies && cfg.currencies[code]) || { symbol: '$', rate: 1 };
    document.querySelectorAll('[data-pr-currency-switch]').forEach(function (el) {
      if (el.value !== code) el.value = code;
    });
    document.querySelectorAll('[data-pr-base-usd]').forEach(function (node) {
      var raw = node.getAttribute('data-pr-base-usd');
      var numeric = parseFloat(raw || '');
      if (isNaN(numeric)) {
        node.textContent = (node.getAttribute('data-pr-fallback') || 'Custom Quote') + ' · ' + code;
        return;
      }
      var converted = Math.round(numeric * entry.rate).toLocaleString('en-US');
      node.textContent = entry.symbol + converted + ' ' + code;
    });
    document.querySelectorAll('[data-pr-currency-input]').forEach(function (input) {
      input.value = code;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Mobile nav toggle
    var toggle = document.querySelector('[data-pr-mobile-toggle]');
    var nav = document.querySelector('.pr-primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('is-open');
      });
    }

    // Currency sync
    document.querySelectorAll('[data-pr-currency-switch]').forEach(function (sel) {
      sel.addEventListener('change', function (e) {
        applyCurrency(e.target.value);
      });
    });

    // Booking / Inquiry REST + WhatsApp form handler
    document.querySelectorAll('[data-pr-inquiry-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var statusEl = form.querySelector('[data-pr-form-status]');
        var btn = form.querySelector('button[type="submit"]');
        var data = {
          fullName: (form.querySelector('[name="fullName"]') || {}).value || '',
          contact: (form.querySelector('[name="contact"]') || {}).value || '',
          serviceType: (form.querySelector('[name="serviceType"]') || {}).value || 'Car Rental & Travel',
          pickupLocation: (form.querySelector('[name="pickupLocation"]') || {}).value || '',
          destination: (form.querySelector('[name="destination"]') || {}).value || '',
          pickupDate: (form.querySelector('[name="pickupDate"]') || {}).value || '',
          pickupTime: (form.querySelector('[name="pickupTime"]') || {}).value || '10:00',
          returnDate: (form.querySelector('[name="returnDate"]') || {}).value || '',
          currency: (form.querySelector('[name="currency"]') || {}).value || 'USD',
          paymentMethod: (form.querySelector('[name="paymentMethod"]') || {}).value || '',
          notes: (form.querySelector('[name="notes"]') || {}).value || '',
          websiteUrl: (form.querySelector('[name="websiteUrl"]') || {}).value || '',
        };

        if (btn) btn.disabled = true;
        if (statusEl) statusEl.textContent = 'Sending booking inquiry...';

        fetch(cfg.restUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-WP-Nonce': cfg.nonce || '',
          },
          body: JSON.stringify(data),
        })
          .then(function (r) {
            return r.json().then(function (body) {
              if (!r.ok) throw new Error(body.error || 'Unable to submit booking.');
              return body;
            });
          })
          .then(function (resp) {
            if (statusEl) {
              statusEl.textContent =
                'Confirmed Reference: ' + resp.referenceCode + '. Opening WhatsApp summary...';
            }
            var waText =
              'Booking Ref: ' +
              resp.referenceCode +
              '\nName: ' +
              data.fullName +
              '\nService: ' +
              data.serviceType +
              '\nPickup: ' +
              data.pickupLocation +
              ' (' +
              data.pickupDate +
              ' ' +
              data.pickupTime +
              ')\nDestination: ' +
              data.destination +
              '\nCurrency: ' +
              data.currency +
              ' · Payment: ' +
              data.paymentMethod;
            var waUrl =
              'https://wa.me/' + cfg.whatsappDigits + '?text=' + encodeURIComponent(waText);
            var linkEl = form.querySelector('[data-pr-wa-fallback]');
            if (linkEl) {
              linkEl.href = waUrl;
              linkEl.style.display = 'inline-flex';
            }
            form.reset();
          })
          .catch(function (err) {
            if (statusEl) statusEl.textContent = err.message || 'Submission failed.';
          })
          .finally(function () {
            if (btn) btn.disabled = false;
          });
      });
    });
  });
})();
