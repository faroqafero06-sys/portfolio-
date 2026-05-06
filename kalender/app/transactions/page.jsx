import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Transaksi',
  description: 'Tambah dan kelola transaksi keuangan',
};

export default function TransactionsPage() {
  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon"><span className="material-symbols-rounded" style={{fontSize:'20px',color:'#fff'}}>account_balance_wallet</span></div>
            <span>uFinance</span>
          </div>
          <nav className="nav">
            <a href="/" data-tooltip="Ringkasan keuangan" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">dashboard</span> Dashboard</a>
            <a href="/transactions" className="active" data-tooltip="Tambah &amp; kelola transaksi" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">receipt_long</span> Transaksi</a>
            <a href="/calendar" data-tooltip="Lihat transaksi per hari" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">calendar_month</span> Kalender</a>
            <a href="/stats" data-tooltip="Grafik income vs expense" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">bar_chart</span> Statistik</a>
            <a href="/budget" data-tooltip="Kontrol pengeluaran harian" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">savings</span> Budget</a>
            <a href="/goals" data-tooltip="Target tabungan kamu" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">emoji_events</span> Goals</a>
          </nav>
          <div className="sidebar-footer">
            <button className="theme-switch" type="button" data-toggle-theme="true" data-tooltip="Ganti tema terang/gelap" data-tooltip-pos="right">
              <span className="theme-switch-label">Dark Mode</span>
              <span className="material-symbols-rounded theme-switch-icon">dark_mode</span>
            </button>
          </div>
        </aside>
        <main className="content">
          <div className="page-header-row">
            <h1 className="page-title">Transaksi</h1>
            <div className="user-greeting-inline">
              Halo, <span className="user-name-display"></span>
              <button className="btn-edit-name" type="button" id="btnEditNameTx" data-tooltip="Ganti nama tampilan">
                <span className="material-symbols-rounded" style={{fontSize:'16px'}}>edit</span>
              </button>
            </div>
          </div>
          <section className="u-panel">
            <form id="transactionForm" className="u-form-grid">
              <div className="u-type-toggle">
                <button type="button" className="u-btn u-btn--secondary" data-type="income" data-tooltip="Pemasukan: gaji, bonus, hadiah, dll" data-tooltip-pos="bottom"><span className="material-symbols-rounded icon-sm">trending_up</span> Income</button>
                <button type="button" className="u-btn u-btn--secondary active" data-type="expense" data-tooltip="Pengeluaran: belanja, makan, transport, dll" data-tooltip-pos="bottom"><span className="material-symbols-rounded icon-sm">trending_down</span> Expense</button>
              </div>
              <label className="u-label" data-tooltip="Jumlah uang dalam Rupiah" data-tooltip-pos="bottom">Amount <input id="amount" type="number" min="0" step="1000" className="u-input" required /></label>
              <label className="u-label" data-tooltip="Tanggal terjadinya transaksi" data-tooltip-pos="bottom">Date <input id="date" type="date" className="u-input" required /></label>
              <label className="u-label" data-tooltip="Kelompokkan transaksi berdasarkan kategori" data-tooltip-pos="bottom">Category <select id="category" className="u-select"></select></label>
              <section id="incomePeriodSection" className="period-inline" hidden>
                <label className="check-row" data-tooltip="Aktifkan untuk otomatis membuat periode budget baru dari pemasukan ini" data-tooltip-pos="bottom"><input id="resetPeriodToggle" type="checkbox" /> Gunakan pemasukan ini untuk reset periode</label>
                <p className="period-warning">Jika sudah ada periode aktif, periode aktif akan diganti.</p>
                <div id="incomePeriodFields" hidden></div>
              </section>
              <label className="u-label" style={{gridColumn:'1/-2'}} data-tooltip="Catatan tambahan (opsional)" data-tooltip-pos="bottom">Note <textarea id="note" className="u-textarea"></textarea></label>
              <button type="submit" className="u-btn u-btn--primary" data-tooltip="Simpan transaksi baru"><span className="material-symbols-rounded icon-sm">add</span> Tambah</button>
            </form>
          </section>
          <section className="u-panel" style={{marginTop:'24px'}}>
            <div className="table-wrap">
              <table className="u-table">
                <thead>
                  <tr>
                    <th data-tooltip="Income = pemasukan, Expense = pengeluaran" data-tooltip-pos="bottom">Type</th>
                    <th data-tooltip="Jumlah transaksi dalam Rupiah" data-tooltip-pos="bottom">Amount</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th data-tooltip="Catatan atau keterangan" data-tooltip-pos="bottom">Note</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="transactionRows"></tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
      <div id="editModal" className="u-modal-overlay">
        <div className="u-modal">
          <div className="u-modal__head">
            <h2 className="u-modal__title">Edit Transaksi</h2>
            <button id="closeModal" type="button" className="u-btn u-btn--icon" data-tooltip="Tutup"><span className="material-symbols-rounded icon-sm">close</span></button>
          </div>
          <div id="linkedPeriodNotice" className="period-linked-warning" hidden>
            <h3 style={{margin:'0 0 12px',fontSize:'15px'}}>Transaksi ini terhubung dengan periode aktif</h3>
            <div className="u-row-actions">
              <button id="editLinkedPeriod" type="button" className="u-btn u-btn--secondary u-btn--sm" data-tooltip="Ubah tanggal/budget periode yang sudah ada">Edit Periode Saja</button>
              <button id="resetLinkedPeriod" type="button" className="u-btn u-btn--primary u-btn--sm" data-tooltip="Hapus periode lama, buat yang baru dari awal">Reset &amp; Buat Periode Baru</button>
            </div>
          </div>
          <form id="editForm" className="grid">
            <label className="u-label">Type <select id="editType" className="u-select"><option value="income">Income</option><option value="expense">Expense</option></select></label>
            <label className="u-label">Amount <input id="editAmount" type="number" min="0" step="1000" className="u-input" required /></label>
            <label className="u-label">Date <input id="editDate" type="date" className="u-input" required /></label>
            <label className="u-label">Category <select id="editCategory" className="u-select"></select></label>
            <label className="u-label">Note <textarea id="editNote" className="u-textarea"></textarea></label>
            <button type="submit" className="u-btn u-btn--primary" style={{width:'100%'}}><span className="material-symbols-rounded icon-sm">save</span> Simpan</button>
          </form>
        </div>
      </div>
      <Script src="/assets/js/periods.js" strategy="lazyOnload" />
      <Script src="/assets/js/transactions.js" strategy="lazyOnload" />
      <Script id="tx-edit-name" strategy="lazyOnload" dangerouslySetInnerHTML={{__html: `document.getElementById('btnEditNameTx')?.addEventListener('click', function() { if(typeof openNameModal==='function') openNameModal(); });`}} />
    </>
  );
}
