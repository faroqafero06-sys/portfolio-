import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Budget',
  description: 'Kontrol pengeluaran harian',
};

export default function BudgetPage() {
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
            <a href="/budget" className="active" data-tooltip="Kontrol pengeluaran harian" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">savings</span> Budget</a>
            <a href="/goals" data-tooltip="Target tabungan kamu" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">emoji_events</span> Goals</a>
          </nav>
          <div className="sidebar-footer">
            <button className="theme-switch" type="button" data-toggle-theme="true" data-tooltip="Ganti tema terang/gelap" data-tooltip-pos="right"><span className="theme-switch-label">Dark Mode</span><span className="material-symbols-rounded theme-switch-icon">dark_mode</span></button>
          </div>
        </aside>
        <main className="content">
          <h1><span className="material-symbols-rounded" style={{verticalAlign:'-4px',marginRight:'8px'}}>savings</span>Budget Hari Ini</h1>
          <div id="budgetStatus" className="u-alert u-alert--safe" data-tooltip="Perbandingan expense hari ini vs daily budget" data-tooltip-pos="bottom">Memuat status budget...</div>
          <section id="periodCard" style={{marginBottom:'24px'}}></section>
          <section id="budgetWrap" className="grid cards"></section>
        </main>
      </div>
      <Script src="/assets/js/periods.js" strategy="lazyOnload" />
      <Script src="/assets/js/budget.js" strategy="lazyOnload" />
    </>
  );
}
