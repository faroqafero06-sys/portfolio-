import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Goals',
  description: 'Target tabungan kamu',
};

export default function GoalsPage() {
  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand"><div className="brand-icon"><span className="material-symbols-rounded" style={{fontSize:'20px',color:'#fff'}}>account_balance_wallet</span></div><span>uFinance</span></div>
          <nav className="nav">
            <a href="/" data-tooltip="Ringkasan keuangan" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">dashboard</span> Dashboard</a>
            <a href="/transactions" data-tooltip="Tambah &amp; kelola transaksi" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">receipt_long</span> Transaksi</a>
            <a href="/calendar" data-tooltip="Lihat transaksi per hari" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">calendar_month</span> Kalender</a>
            <a href="/stats" data-tooltip="Grafik income vs expense" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">bar_chart</span> Statistik</a>
            <a href="/budget" data-tooltip="Kontrol pengeluaran harian" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">savings</span> Budget</a>
            <a href="/goals" className="active" data-tooltip="Target tabungan kamu" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">emoji_events</span> Goals</a>
          </nav>
          <div className="sidebar-footer">
            <button className="theme-switch" type="button" data-toggle-theme="true" data-tooltip="Ganti tema terang/gelap" data-tooltip-pos="right"><span className="theme-switch-label">Dark Mode</span><span className="material-symbols-rounded theme-switch-icon">dark_mode</span></button>
          </div>
        </aside>
        <main className="content">
          <h1><span className="material-symbols-rounded" style={{verticalAlign:'-4px',marginRight:'8px'}}>emoji_events</span>Goals Tabungan</h1>
          <section className="u-panel">
            <form id="goalForm" className="u-form-grid">
              <label className="u-label" data-tooltip="Nama tujuan tabungan" data-tooltip-pos="bottom">Nama Goal <input id="goalName" className="u-input" required /></label>
              <label className="u-label" data-tooltip="Jumlah target dalam Rupiah" data-tooltip-pos="bottom">Target <input id="targetAmount" type="number" min="0" step="1000" className="u-input" required /></label>
              <label className="u-label" data-tooltip="Batas waktu pencapaian (opsional)" data-tooltip-pos="bottom">Deadline <input id="deadline" type="date" className="u-input" /></label>
              <button type="submit" className="u-btn u-btn--primary" data-tooltip="Buat goal tabungan baru"><span className="material-symbols-rounded icon-sm">add</span> Tambah Goal</button>
            </form>
          </section>
          <section id="goalsList" className="grid two-col" style={{marginTop:'24px'}}></section>
        </main>
      </div>
      <Script src="/assets/js/goals.js" strategy="lazyOnload" />
    </>
  );
}
