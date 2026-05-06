function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + Number(days));
  return date.toISOString().slice(0, 10);
}

function diffDays(startDate, endDate) {
  return Math.round((new Date(`${endDate}T00:00:00`) - new Date(`${startDate}T00:00:00`)) / 86400000);
}

function periodFormHtml(prefix = 'period') {
  return `
    <div class="period-form grid">
      <label class="u-label">Tanggal Mulai <input id="${prefix}Start" type="date" class="u-input" required></label>
      <label class="u-label">Durasi
        <div class="period-duration-row">
          <button type="button" class="u-btn u-btn--secondary u-btn--sm" data-duration="7">7</button>
          <button type="button" class="u-btn u-btn--secondary u-btn--sm" data-duration="14">14</button>
          <button type="button" class="u-btn u-btn--secondary u-btn--sm" data-duration="21">21</button>
          <input id="${prefix}Duration" type="number" min="1" placeholder="Custom" class="u-input">
        </div>
      </label>
      <label class="u-label">Tanggal Akhir <input id="${prefix}End" type="date" class="u-input" required></label>
      <label class="u-label">Mode Budget
        <select id="${prefix}Mode" class="u-select">
          <option value="auto">Auto</option>
          <option value="manual">Manual</option>
        </select>
      </label>
      <label class="u-label">Daily Budget <input id="${prefix}DailyBudget" type="number" min="0" step="1000" class="u-input" disabled></label>
      <p id="${prefix}Error" class="inline-error"></p>
    </div>
  `;
}

function bindPeriodForm(prefix = 'period', initial = {}) {
  const start = document.querySelector(`#${prefix}Start`);
  const end = document.querySelector(`#${prefix}End`);
  const duration = document.querySelector(`#${prefix}Duration`);
  const mode = document.querySelector(`#${prefix}Mode`);
  const dailyBudget = document.querySelector(`#${prefix}DailyBudget`);

  start.value = initial.start_date || new Date().toISOString().slice(0, 10);
  end.value = initial.end_date || addDays(start.value, initial.total_days || 14);
  duration.value = initial.total_days || diffDays(start.value, end.value);
  mode.value = initial.budget_mode || 'auto';
  dailyBudget.value = initial.daily_budget || '';
  dailyBudget.disabled = mode.value === 'auto';

  const container = start.closest('.period-form');
  container.querySelectorAll(`[data-duration]`).forEach((button) => {
    button.addEventListener('click', () => {
      duration.value = button.dataset.duration;
      end.value = addDays(start.value, duration.value);
    });
  });

  duration.addEventListener('input', () => {
    if (Number(duration.value) > 0 && start.value) end.value = addDays(start.value, duration.value);
  });
  start.addEventListener('change', () => {
    if (Number(duration.value) > 0) end.value = addDays(start.value, duration.value);
  });
  end.addEventListener('change', () => {
    if (start.value && end.value) duration.value = Math.max(0, diffDays(start.value, end.value));
  });
  mode.addEventListener('change', () => {
    dailyBudget.disabled = mode.value === 'auto';
    dailyBudget.toggleAttribute('required', mode.value === 'manual');
  });
}

function readPeriodForm(prefix = 'period') {
  const data = {
    start_date: document.querySelector(`#${prefix}Start`).value,
    end_date: document.querySelector(`#${prefix}End`).value,
    budget_mode: document.querySelector(`#${prefix}Mode`).value,
    daily_budget: document.querySelector(`#${prefix}DailyBudget`).value,
  };
  const error = document.querySelector(`#${prefix}Error`);
  error.textContent = '';

  if (!data.start_date || !data.end_date) {
    error.textContent = 'Tanggal mulai dan akhir wajib diisi.';
    return null;
  }
  if (diffDays(data.start_date, data.end_date) <= 0) {
    error.textContent = 'Tanggal akhir harus setelah tanggal mulai.';
    return null;
  }
  if (data.budget_mode === 'manual' && Number(data.daily_budget) <= 0) {
    error.textContent = 'Daily budget manual wajib lebih dari 0.';
    return null;
  }
  if (data.budget_mode === 'auto') data.daily_budget = null;
  return data;
}

async function renderPeriodCard(selector = '#periodCard') {
  const card = document.querySelector(selector);
  if (!card) return;
  const summary = await FinanceAPI.summary();
  const period = summary.period;

  if (!period) {
    card.innerHTML = `
      <section class="period-card period-muted">
        <div class="period-head"><h2>TIDAK ADA PERIODE AKTIF</h2><button type="button" class="u-btn u-btn--primary" data-open-period data-tooltip="Buat periode budget baru">+ Set Periode</button></div>
        <p style="margin-top:12px;color:var(--text-secondary)">Kalkulasi budget dinonaktifkan sampai periode dibuat.</p>
      </section>
    `;
  } else if (period.periode_status === 'EXPIRED') {
    card.innerHTML = `
      <section class="period-card period-expired">
        <div class="period-head"><h2>PERIODE BERAKHIR</h2><button type="button" class="u-btn u-btn--primary" data-open-period data-tooltip="Buat periode budget baru">+ Periode Baru</button></div>
        <p style="margin-top:12px">Berakhir pada ${period.end_date}. Silakan set periode baru untuk melanjutkan.</p>
      </section>
    `;
  } else {
    const elapsed = Math.max(0, period.total_days - period.sisa_hari);
    const progress = pct(elapsed, period.total_days);
    card.innerHTML = `
      <section class="period-card">
        <div class="period-head">
          <h2>PERIODE AKTIF</h2>
          <div class="u-row-actions"><button type="button" class="u-btn u-btn--secondary u-btn--sm" data-edit-period data-tooltip="Ubah tanggal atau budget">Edit</button><button type="button" class="u-btn u-btn--danger u-btn--sm" data-close-period data-tooltip="Akhiri periode aktif">Tutup Periode</button></div>
        </div>
        <p style="margin-top:8px;color:var(--text-secondary)">${period.start_date} → ${period.end_date} · ${period.total_days} hari total</p>
        <div class="period-meta">
          <span>Sisa: ${period.sisa_hari} hari</span>
          <span class="u-badge ${period.budget_mode === 'auto' ? 'u-badge--auto' : 'u-badge--manual'}" data-tooltip="${period.budget_mode === 'auto' ? 'Budget dihitung otomatis dari saldo ÷ sisa hari' : 'Budget diset manual oleh kamu'}">${period.budget_mode.toUpperCase()}</span>
          <span>Daily Budget: ${rupiah(period.daily_budget)}</span>
        </div>
        <div class="period-bar-track"><div class="period-bar-fill" style="width:${progress}%"></div></div>
        <p style="margin-top:8px;font-size:13px;color:var(--text-muted)">${elapsed} hari berlalu dari ${period.total_days}</p>
      </section>
    `;
  }

  card.querySelectorAll('[data-open-period]').forEach((button) => button.addEventListener('click', () => openPeriodModal()));
  card.querySelectorAll('[data-edit-period]').forEach((button) => button.addEventListener('click', () => openPeriodModal(summary.period)));
  card.querySelectorAll('[data-close-period]').forEach((button) => button.addEventListener('click', async () => {
    if (confirm('Tutup periode aktif?')) {
      await FinanceAPI.closeActivePeriod();
      await renderPeriodCard(selector);
      if (window.loadDashboard) await window.loadDashboard();
    }
  }));
}

function ensurePeriodModal() {
  if (document.querySelector('#periodModal')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="periodModal" class="u-modal-overlay">
      <div class="u-modal">
        <div class="u-modal__head"><h2 id="periodModalTitle" class="u-modal__title">Set Periode</h2><button id="closePeriodModal" type="button" class="u-btn u-btn--icon">✕</button></div>
        <form id="periodModalForm" class="grid">
          ${periodFormHtml('modalPeriod')}
          <button type="submit" class="u-btn u-btn--primary" style="width:100%">Simpan Periode</button>
        </form>
      </div>
    </div>
  `);
  document.querySelector('#closePeriodModal').addEventListener('click', () => document.querySelector('#periodModal').classList.remove('open'));
}

function openPeriodModal(initial = null) {
  ensurePeriodModal();
  document.querySelector('#periodModalTitle').textContent = initial ? 'Edit Periode' : 'Set Periode';
  bindPeriodForm('modalPeriod', initial || {});
  const form = document.querySelector('#periodModalForm');
  form.onsubmit = async (event) => {
    event.preventDefault();
    const data = readPeriodForm('modalPeriod');
    if (!data) return;
    if (initial) {
      await FinanceAPI.updateActivePeriod(data);
    } else {
      try {
        const active = await FinanceAPI.activePeriod();
        if (active?.id && !confirm('Periode aktif akan diganti. Lanjutkan?')) return;
      } catch (error) {
        // No active period is a valid state.
      }
      await FinanceAPI.createPeriod(data);
    }
    document.querySelector('#periodModal').classList.remove('open');
    await renderPeriodCard();
    if (window.loadDashboard) await window.loadDashboard();
  };
  document.querySelector('#periodModal').classList.add('open');
}

window.Periods = {
  addDays,
  diffDays,
  periodFormHtml,
  bindPeriodForm,
  readPeriodForm,
  renderPeriodCard,
  openPeriodModal,
};

document.addEventListener('DOMContentLoaded', () => renderPeriodCard().catch((error) => console.warn(error.message)));
