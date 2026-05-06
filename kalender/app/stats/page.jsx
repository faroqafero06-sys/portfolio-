import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Statistik',
  description: 'Grafik income vs expense',
};

export default function StatsPage() {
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
            <a href="/transactions" data-tooltip="Tambah &amp; kelola transaksi" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">receipt_long</span> Transaksi</a>
            <a href="/calendar" data-tooltip="Lihat transaksi per hari" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">calendar_month</span> Kalender</a>
            <a href="/stats" className="active" data-tooltip="Grafik income vs expense" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">bar_chart</span> Statistik</a>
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
          <div className="topbar">
            <h1><span className="material-symbols-rounded" style={{verticalAlign:'-4px',marginRight:'8px'}}>bar_chart</span>Statistik</h1>
            <div className="u-row-actions">
              <button className="u-btn u-btn--primary u-btn--sm active" data-period="daily" data-tooltip="Grafik per hari">Harian</button>
              <button className="u-btn u-btn--secondary u-btn--sm" data-period="monthly" data-tooltip="Grafik per bulan">Bulanan</button>
              <button className="u-btn u-btn--secondary u-btn--sm" data-period="yearly" data-tooltip="Grafik per tahun">Tahunan</button>
            </div>
          </div>
          <section className="grid two-col">
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>show_chart</span>Income vs Expense</h2><canvas id="incomeExpenseChart"></canvas></div>
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>donut_large</span>Expense per Kategori</h2><canvas id="categoryChart"></canvas></div>
          </section>
        </main>
      </div>
      <Script src="https://cdn.jsdelivr.net/npm/chart.js" strategy="beforeInteractive" />
      <Script src="/assets/js/stats.js" strategy="lazyOnload" />
    </>
  );
}
