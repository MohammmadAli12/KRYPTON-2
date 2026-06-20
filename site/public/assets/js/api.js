/**
 * KryptonIX — Frontend API Integration
 * Handles form submissions to the Express backend running on localhost:5000
 */

const API_BASE = 'http://localhost:5000/api';

// ─── Toast Notification ────────────────────────────────────────
function showToast(message, type = 'success') {
  // Remove any existing toast
  const old = document.getElementById('krx-toast');
  if (old) old.remove();

  const colors = {
    success: { bg: '#10b981', icon: '✅' },
    error:   { bg: '#ef4444', icon: '❌' },
    info:    { bg: '#3b82f6', icon: 'ℹ️' },
  };
  const { bg, icon } = colors[type] || colors.info;

  const toast = document.createElement('div');
  toast.id = 'krx-toast';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '32px',
    right:        '32px',
    zIndex:       '99999',
    background:   bg,
    color:        '#fff',
    padding:      '16px 24px',
    borderRadius: '12px',
    fontFamily:   'inherit',
    fontSize:     '15px',
    fontWeight:   '600',
    display:      'flex',
    alignItems:   'center',
    gap:          '10px',
    boxShadow:    '0 8px 32px rgba(0,0,0,0.25)',
    opacity:      '0',
    transform:    'translateY(20px)',
    transition:   'all 0.4s cubic-bezier(0.2,0.8,0.2,1)',
    maxWidth:     '400px',
  });

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  // Auto-dismiss after 5 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}

// ─── Set button loading state ──────────────────────────────────
function setButtonLoading(btn, loading) {
  if (!btn) return;
  if (loading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Sending...`;
    btn.disabled = true;
    btn.style.opacity = '0.7';
  } else {
    btn.innerHTML = btn.dataset.originalText || 'Submit';
    btn.disabled = false;
    btn.style.opacity = '1';
  }
}

// ─── Contact Form Handler ──────────────────────────────────────
function initContactFormAPI() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log('[Frontend] Contact form submit triggered.');
    
    const btn = form.querySelector('[type="submit"]');
    setButtonLoading(btn, true);

    // Map fields from contact.html to backend expected fields
    const firstName = form.querySelector('[name="first_name"]')?.value?.trim() || '';
    const lastName  = form.querySelector('[name="last_name"]')?.value?.trim() || '';
    const name = (firstName + ' ' + lastName).trim();
    
    const service = form.querySelector('[name="service"]')?.value?.trim();

    const body = {
      name:    name || form.querySelector('[name="name"]')?.value?.trim(), // Fallback if name is a single field
      email:   form.querySelector('[name="email"]')?.value?.trim(),
      phone:   form.querySelector('[name="phone"]')?.value?.trim() || '', // contact.html might not have phone
      subject: service || form.querySelector('[name="subject"]')?.value?.trim(),
      message: form.querySelector('[name="message"]')?.value?.trim(),
    };
    
    console.log('[Frontend] Payload being sent:', body);

    try {
      const res  = await fetch(`${API_BASE}/contact`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      });
      const data = await res.json();
      console.log('[Frontend] API response received:', res.status, data);

      if (res.ok && data.success) {
        showToast(data.message, 'success');
        form.reset();
      } else if (data.errors) {
        const firstErr = data.errors[0]?.message || data.message;
        showToast(firstErr, 'error');
      } else {
        showToast(data.message || 'Submission failed. Please try again.', 'error');
      }
    } catch (err) {
      showToast('Could not reach the server. Make sure the backend is running on port 5000.', 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

// ─── Project Request Form Handler ──────────────────────────────
function initProjectFormAPI() {
  const form = document.getElementById('project-request-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log('[Frontend] Project Request form submit triggered.');
    
    const btn = form.querySelector('[type="submit"]');
    setButtonLoading(btn, true);

    // Collect checkbox arrays
    const getChecked = (name) =>
      [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);

    const body = {
      business_name:     form.querySelector('[name="business_name"]')?.value?.trim()  || form.querySelectorAll('.input-field')[0]?.value?.trim(),
      owner_name:        form.querySelector('[name="owner_name"]')?.value?.trim()     || form.querySelectorAll('.input-field')[1]?.value?.trim(),
      phone:             form.querySelector('[name="phone"]')?.value?.trim()           || form.querySelectorAll('.input-field')[2]?.value?.trim(),
      email:             form.querySelector('[name="email"]')?.value?.trim()           || form.querySelectorAll('.input-field')[3]?.value?.trim(),
      business_location: form.querySelector('[name="business_location"]')?.value?.trim() || form.querySelectorAll('.input-field')[4]?.value?.trim(),
      business_type:     form.querySelector('[name="business_type"]')?.value?.trim()  || form.querySelectorAll('.input-field')[5]?.value?.trim(),
      project_types:     getChecked('proj_type'),
      required_features: getChecked('feature'),
      budget_range:      form.querySelector('input[name="budget"]:checked')?.value,
      timeline:          form.querySelector('input[name="timeline"]:checked')?.value,
      additional_notes:  form.querySelector('textarea[name="additional_notes"]')?.value?.trim() || form.querySelector('textarea')?.value?.trim(),
    };

    console.log('[Frontend] Payload being sent:', body);

    // Basic client-side validation
    if (!body.business_name || !body.owner_name || !body.phone || !body.email) {
      showToast('Please fill in all required Business Information fields.', 'error');
      setButtonLoading(btn, false);
      return;
    }
    if (!body.email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      setButtonLoading(btn, false);
      return;
    }
    if (body.project_types.length === 0) {
      showToast('Please select at least one Project Type.', 'error');
      setButtonLoading(btn, false);
      return;
    }

    try {
      const res  = await fetch(`${API_BASE}/project-request`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      });
      const data = await res.json();
      console.log('[Frontend] API response received:', res.status, data);

      if (res.ok && data.success) {
        showToast(data.message, 'success');
        form.reset();
        // Scroll to top of form with a nice animation
        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (data.errors) {
        const firstErr = data.errors[0]?.message || data.message;
        showToast(firstErr, 'error');
      } else {
        showToast(data.message || 'Submission failed. Please try again.', 'error');
      }
    } catch (err) {
      showToast('Could not reach the server. Make sure the backend is running: npm run server', 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

// ─── Add spin keyframes once ───────────────────────────────────
(function addSpinStyle() {
  if (document.getElementById('krx-api-styles')) return;
  const style = document.createElement('style');
  style.id = 'krx-api-styles';
  style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
})();

// ─── Init on DOM ready ─────────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initContactFormAPI();
    initProjectFormAPI();
  });
} else {
  initContactFormAPI();
  initProjectFormAPI();
}
