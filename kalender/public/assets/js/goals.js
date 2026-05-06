async function bootGoals() {
  document.querySelector('#goalForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    await FinanceAPI.createGoal({
      name: document.querySelector('#goalName').value,
      target_amount: document.querySelector('#targetAmount').value,
      deadline: document.querySelector('#deadline').value || null,
    });
    event.target.reset();
    await renderGoals();
  });
  await renderGoals();
}

async function renderGoals() {
  const wrap = document.querySelector('#goalsList');
  setLoading(wrap);
  const goals = await FinanceAPI.goals();
  wrap.innerHTML = goals.length ? goals.map((goal) => {
    const progress = pct(Number(goal.current_amount), Number(goal.target_amount));
    return `
      <article class="u-card">
        <div class="u-section-header" style="margin-bottom:12px">
          <h3 style="margin:0;font-size:15px">${goal.name}</h3>
          <span class="u-badge ${goal.status === 'achieved' ? 'u-badge--active' : 'u-badge--primary'}">${goal.status === 'achieved' ? 'Tercapai' : 'Aktif'}</span>
        </div>
        <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">${rupiah(goal.current_amount)} / ${rupiah(goal.target_amount)} ${goal.deadline ? `— ${goal.deadline}` : ''}</p>
        <div class="u-progress"><div class="u-progress__fill u-progress__fill--secondary" style="width:${progress}%"></div></div>
        <p style="font-size:12px;font-weight:600;color:var(--secondary);text-align:right;margin-top:6px">${Math.round(progress)}%</p>
        <div class="u-row-actions" style="margin-top:14px">
          <input type="number" min="0" step="1000" placeholder="Top-up" class="u-input" style="flex:1;min-height:36px" data-topup-input="${goal.id}" data-tooltip="Masukkan jumlah top-up" data-tooltip-pos="bottom">
          <button type="button" class="u-btn u-btn--primary u-btn--sm" data-topup="${goal.id}" data-tooltip="Tambah saldo ke goal ini">Top-up</button>
          <button type="button" class="u-btn u-btn--danger u-btn--sm" data-delete-goal="${goal.id}" data-tooltip="Hapus goal permanen">Delete</button>
        </div>
      </article>
    `;
  }).join('') : emptyState('Belum ada goal tabungan.');

  wrap.querySelectorAll('[data-topup]').forEach((button) => button.addEventListener('click', async () => {
    const input = wrap.querySelector(`[data-topup-input="${button.dataset.topup}"]`);
    if (Number(input.value) > 0) {
      await FinanceAPI.updateGoal(button.dataset.topup, { top_up: Number(input.value) });
      await renderGoals();
    }
  }));

  wrap.querySelectorAll('[data-delete-goal]').forEach((button) => button.addEventListener('click', async () => {
    if (confirm('Hapus goal ini?')) {
      await FinanceAPI.deleteGoal(button.dataset.deleteGoal);
      await renderGoals();
    }
  }));
}

document.addEventListener('DOMContentLoaded', () => bootGoals().catch((error) => alert(error.message)));
