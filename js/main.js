/* ============================================================
   Medi-Care Family Clinic — Public Website JS
   ============================================================ */

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('.nav-links a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Highlight active nav link based on current page
  const page = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Contact form handling
  const form = document.getElementById('appointment-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const success = document.getElementById('form-success');
      const name = document.getElementById('req-name');
      const who = name ? name.value.trim().split(' ')[0] : '';
      if (success) {
        success.innerHTML =
          `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>` +
          `Thank you${who ? ', ' + who : ''}! Your appointment request has been received. We'll call you shortly to confirm.`;
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  // Dismissible demo banner
  const demoClose = document.getElementById('demo-close');
  if (demoClose) {
    demoClose.addEventListener('click', () => {
      document.documentElement.classList.add('demo-off');
      try { sessionStorage.setItem('demo_dismissed', 'true'); } catch (e) {}
    });
  }

  // Landing-page booking form
  const booking = document.getElementById('booking-form');
  if (booking) {
    booking.addEventListener('submit', e => {
      e.preventDefault();
      // Lightweight required-field check (form uses novalidate)
      const required = ['b-name', 'b-phone', 'b-service', 'b-symptoms', 'b-date', 'b-time'];
      let firstBad = null;
      required.forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) { el.style.borderColor = '#EF4444'; if (!firstBad) firstBad = el; }
        else if (el) { el.style.borderColor = ''; }
      });
      const consent = document.getElementById('b-consent');
      if (!consent.checked) { firstBad = firstBad || consent; }
      if (firstBad) { firstBad.focus(); firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }

      const success = document.getElementById('booking-success');
      const who = (document.getElementById('b-name').value.trim().split(' ')[0]) || '';
      const dateVal = document.getElementById('b-date').value;
      const niceDate = dateVal ? new Date(dateVal).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
      const time = document.getElementById('b-time').value;
      success.innerHTML =
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>` +
        `<span>Thank you${who ? ', ' + who : ''}! Your request for <b>${niceDate || 'your chosen date'}${time ? ' — ' + time : ''}</b> has been received. Our team will call you shortly to confirm.</span>`;
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      booking.reset();
      document.querySelectorAll('#booking-form [style]').forEach(el => el.style.borderColor = '');
    });
  }

  // Simple count-up for stats
  document.querySelectorAll('.stat-card .num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      cur += step;
      if (cur >= target) { el.textContent = target + suffix; }
      else { el.textContent = cur + suffix; requestAnimationFrame(tick); }
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { tick(); io.disconnect(); } });
    }, { threshold: .5 });
    io.observe(el);
  });
});
