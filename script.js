// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Navbar shadow on scroll
const nav = document.querySelector('.app-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }});
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Toast helper
const toastEl = document.getElementById('appToast');
const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
function notify(msg, ok = true){
  document.getElementById('toastMsg').textContent = msg;
  toastEl.classList.toggle('text-bg-success', ok);
  toastEl.classList.toggle('text-bg-danger', !ok);
  toastEl.classList.toggle('text-bg-dark', false);
  toast.show();
}

// Show / hide password
document.querySelectorAll('.pw-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById(btn.dataset.target);
    const icon = btn.querySelector('i');
    if (inp.type === 'password'){ inp.type = 'text'; icon.className = 'bi bi-eye-slash'; }
    else { inp.type = 'password'; icon.className = 'bi bi-eye'; }
  });
});

// Password strength
const pw = document.getElementById('regPassword');
const strength = document.querySelector('.strength');
const strengthLabel = document.querySelector('.strength-label');
const labels = ['Too weak','Weak','Fair','Good','Strong'];
pw.addEventListener('input', () => {
  const v = pw.value;
  let score = 0;
  if (v.length >= 8) score++;
  if (/[A-Z]/.test(v)) score++;
  if (/[0-9]/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v)) score++;
  strength.dataset.level = score;
  strengthLabel.textContent = labels[score];
});

// Confirm password match
const confirmPw = document.getElementById('regConfirm');
confirmPw.addEventListener('input', () => {
  if (confirmPw.value && confirmPw.value !== pw.value){
    confirmPw.setCustomValidity('mismatch');
  } else {
    confirmPw.setCustomValidity('');
  }
});

// ============ Backend wiring (PHP + MySQL) ============
// Set API_BASE to '' when served from the same folder as PHP (XAMPP).
// Set to a full URL like 'http://localhost/auth-ui' if hosted elsewhere.
const API_BASE = '';

function debounce(fn, ms = 500){
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

async function checkAvailability(field, value){
  try {

    const url = `${API_BASE}/php/check.php?field=${field}&value=${encodeURIComponent(value)}`;

    console.log("Checking URL:", url);

    const res = await fetch(url);

    console.log("Status:", res.status);

    const data = await res.json();

    console.log("Response:", data);

    return data;

  } catch (err) {

    console.error("CHECK ERROR:", err);

    return { ok:false, available:false };
  }
}

const userInput = document.getElementById('regUsername');
const userStatus = document.querySelector('.ajax-status');
userInput.addEventListener('input', debounce(async () => {
  const v = userInput.value.trim();
  if (v.length < 3){ userStatus.textContent=''; userStatus.className='form-text ajax-status'; return; }
  userStatus.textContent = 'Checking…';
  userStatus.className = 'form-text ajax-status checking';
  const r = await checkAvailability('username', v);
  if (r.available){
    userStatus.textContent = '✓ Username available';
    userStatus.className = 'form-text ajax-status ok';
    userInput.setCustomValidity('');
  } else {
    userStatus.textContent = '✗ Username already taken';
    userStatus.className = 'form-text ajax-status bad';
    userInput.setCustomValidity('taken');
  }
}, 450));

const emailInput = document.getElementById('regEmail');
const emailStatus = document.querySelector('.ajax-status-email');
emailInput.addEventListener('input', debounce(async () => {
  const v = emailInput.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ emailStatus.textContent=''; emailStatus.className='form-text ajax-status-email'; return; }
  emailStatus.textContent = 'Checking…';
  emailStatus.className = 'form-text ajax-status-email checking';
  const r = await checkAvailability('email', v);
  if (r.available){
    emailStatus.textContent = '✓ Email available';
    emailStatus.className = 'form-text ajax-status-email ok';
    emailInput.setCustomValidity('');
  } else {
    emailStatus.textContent = '✗ Email already registered';
    emailStatus.className = 'form-text ajax-status-email bad';
    emailInput.setCustomValidity('taken');
  }
}, 450));

async function postJSON(url, payload){
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  let data = {}; try { data = await res.json(); } catch {}
  return { status: res.status, data };
}

// Real form submission to PHP endpoints
document.querySelectorAll('.needs-validation').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()){
      form.classList.add('was-validated');
      notify('Please fix the highlighted fields.', false);
      return;
    }
    form.classList.add('was-validated');

    const isLogin = form.id === 'loginForm';
    const fd = new FormData(form);
    const payload = isLogin
      ? { identifier: fd.get('identifier') || fd.get('email') || fd.get('username'),
          password:   fd.get('password') }
      : { fullName: fd.get('fullName'),
          username: fd.get('username'),
          email:    fd.get('email'),
          password: fd.get('password') };

    try {
      const url = `${API_BASE}/php/${isLogin ? 'login' : 'register'}.php`;
      const { status, data } = await postJSON(url, payload);
      if (status >= 200 && status < 300 && data.ok){
        notify(data.message || (isLogin ? 'Welcome back! 👋' : 'Account created 🎉'), true);
        form.reset();
        form.classList.remove('was-validated');
        if (strength) { strength.dataset.level = 0; strengthLabel.textContent = 'Strength'; }
      } else {
        notify(data.message || 'Something went wrong', false);
      }
    } catch {
      notify('Cannot reach server. Is PHP running?', false);
    }
  });
});