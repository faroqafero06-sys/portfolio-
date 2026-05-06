async function loadBudget() {
  const summary = await FinanceAPI.summary();
  const progress = pct(summary.today_expense, summary.daily_budget);
  document.querySelector('#budgetWrap').innerHTML = `
    <article class="u-card u-metric" data-tooltip="Batas pengeluaran per hari dari periode aktif" data-tooltip-pos="bottom">
      <div class="u-metric__label">Daily Budget Hari Ini</div>
      <div class="u-metric__value">${rupiah(summary.daily_budget)}</div>
    </article>
    <article class="u-card u-metric" data-tooltip="Total pengeluaran kamu hari ini" data-tooltip-pos="bottom">
      <div class="u-metric__label">Expense Hari Ini</div>
      <div class="u-metric__value">${rupiah(summary.today_expense)}</div>
      <div class="u-progress" style="margin-top:14px"><div class="u-progress__fill" style="width:${progress}%"></div></div>
    </article>
    <article class="u-card u-metric" data-tooltip="Total income dikurangi total expense" data-tooltip-pos="bottom">
      <div class="u-metric__label">Saldo Aktif</div>
      <div class="u-metric__value">${rupiah(summary.balance)}</div>
    </article>
    <article class="u-card u-metric" data-tooltip="Hari tersisa dalam periode budget" data-tooltip-pos="bottom">
      <div class="u-metric__label">Sisa Hari Bulan Ini</div>
      <div class="u-metric__value">${summary.remaining_days}</div>
      <p style="margin:12px 0 0;font-size:13px;color:var(--text-muted)">${summary.period ? `${summary.period.start_date} sampai ${summary.period.end_date}` : 'Tidak ada periode aktif.'}</p>
    </article>
  `;
  const status = document.querySelector('#budgetStatus');
  status.className = `u-alert ${summary.alert_status === 'WARNING' ? 'u-alert--warning' : summary.alert_status === 'SAFE' ? 'u-alert--safe' : 'u-alert--neutral'}`;
  if (summary.period_status === 'NO_PERIOD') {
    status.textContent = 'Budget tidak aktif - set periode dulu.';
  } else if (summary.period_status === 'EXPIRED') {
    status.textContent = 'Periode berakhir - buat periode baru.';
  } else if (summary.alert_status === 'WARNING') {
    status.textContent = 'WARNING: expense hari ini sudah melewati batas daily budget.';
  } else {
    status.textContent = 'AMAN: expense hari ini masih terkendali.';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadBudget().catch((error) => alert(error.message));
});
