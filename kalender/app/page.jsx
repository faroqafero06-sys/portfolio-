import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Dashboard',
  description: 'Ringkasan keuangan personal kamu',
};

export default function DashboardPage() {
  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon"><span className="material-symbols-rounded" style={{fontSize:'20px',color:'#fff'}}>account_balance_wallet</span></div>
            <span>uFinance</span>
          </div>
          <nav className="nav">
            <a href="/" className="active" data-tooltip="Ringkasan keuangan" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">dashboard</span> Dashboard</a>
            <a href="/transactions" data-tooltip="Tambah &amp; kelola transaksi" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">receipt_long</span> Transaksi</a>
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
          <div className="greeting-card animate-in">
            <div className="greeting-text">
              <span className="greeting-label">Selamat datang,</span>
              <span className="user-name-display greeting-name"></span>
            </div>
            <div className="greeting-meta">
              <span id="greeting-date"></span>
              <button className="btn-edit-name" type="button" onClick={() => {}} id="btnEditName" data-tooltip="Ganti nama tampilan">
                <span className="material-symbols-rounded" style={{fontSize:'16px'}}>edit</span>
              </button>
            </div>
          </div>
          <div id="todayAlert" className="u-alert u-alert--safe animate-in" data-tooltip="Status pengeluaran dibanding daily budget" data-tooltip-pos="bottom">Memuat status hari ini...</div>
          <section id="metrics" className="grid cards"></section>
          <section id="periodCard" style={{marginTop:'24px'}}></section>
          <section className="grid two-col" style={{marginTop:'24px'}}>
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>trending_down</span>Expense 7 Hari</h2><canvas id="expense7"></canvas></div>
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>donut_large</span>Kategori Expense</h2><canvas id="categoryDonut"></canvas></div>
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>receipt</span>5 Transaksi Terbaru</h2><div id="latest"></div></div>
            <div className="u-panel"><h2><span className="material-symbols-rounded icon-sm" style={{verticalAlign:'-3px',marginRight:'6px'}}>flag</span>Goals Aktif</h2><div id="goalProgress" className="grid"></div></div>
          </section>
        </main>
      </div>
      <Script src="https://cdn.jsdelivr.net/npm/chart.js" strategy="beforeInteractive" />
      <Script src="/assets/js/periods.js" strategy="lazyOnload" />
      <Script src="/assets/js/dashboard.js" strategy="lazyOnload" />
      <Script id="dashboard-edit-name" strategy="lazyOnload" dangerouslySetInnerHTML={{__html: `document.getElementById('btnEditName')?.addEventListener('click', function() { if(typeof openNameModal==='function') openNameModal(); });`}} />
    </>
  );
}
