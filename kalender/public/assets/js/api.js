const API_BASE = '/api';

// Cookie-based JWT auth — browser sends cookie automatically with same-origin fetch.
// No need to inject headers manually.
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    credentials: 'same-origin', // ensure cookies are sent
    ...options,
  });

  // Redirect to login on 401
  if (response.status === 401) {
    window.location.href = '/login';
    throw new Error('Sesi habis. Silakan login kembali.');
  }

  const payload = await response.json();
  if (!response.ok || payload.status === 'error') {
    throw new Error(payload.message || 'API request failed');
  }
  return payload.data;
}

const FinanceAPI = {
  categories:          ()         => request('/categories'),
  transactions:        (date='')  => request(`/transactions${date ? `?date=${date}` : ''}`),
  calendar:            (month)    => request(`/calendar?month=${encodeURIComponent(month)}`),
  createTransaction:   (data)     => request('/transactions',         { method:'POST',   body:JSON.stringify(data) }),
  updateTransaction:   (id, data) => request(`/transactions?id=${id}`,{ method:'PUT',    body:JSON.stringify(data) }),
  deleteTransaction:   (id)       => request(`/transactions?id=${id}`,{ method:'DELETE' }),
  summary:             (days='')  => request(`/summary${days ? `?days=${encodeURIComponent(days)}` : ''}`),
  activePeriod:        ()         => request('/periods?action=active'),
  createPeriod:        (data)     => request('/periods',              { method:'POST',   body:JSON.stringify(data) }),
  updateActivePeriod:  (data)     => request('/periods?action=active',{ method:'PUT',    body:JSON.stringify(data) }),
  closeActivePeriod:   ()         => request('/periods?action=active',{ method:'DELETE' }),
  goals:               ()         => request('/goals'),
  createGoal:          (data)     => request('/goals',                { method:'POST',   body:JSON.stringify(data) }),
  updateGoal:          (id, data) => request(`/goals?id=${id}`,       { method:'PUT',    body:JSON.stringify(data) }),
  deleteGoal:          (id)       => request(`/goals?id=${id}`,       { method:'DELETE' }),
  stats:               (period='daily') => request(`/stats?period=${period}`),
};

const rupiah = (value) => new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
}).format(Number(value || 0));

const pct = (current, target) => Math.max(0, Math.min(100, target > 0 ? (current / target) * 100 : 0));

function budgetDaysOverride() {
  const value = Number(localStorage.getItem('budget_days_override') || 0);
  return value > 0 ? value : '';
}

function setLoading(el, text = 'Memuat data...') {
  el.innerHTML = `<div class="u-loading">${text}</div>`;
}

function emptyState(text) {
  return `<div class="u-empty">${text}</div>`;
}
