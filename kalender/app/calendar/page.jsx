import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Kalender',
  description: 'Lihat transaksi per hari di kalender',
};

export default function CalendarPage() {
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
            <a href="/calendar" className="active" data-tooltip="Lihat transaksi per hari" data-tooltip-pos="right"><span className="material-symbols-rounded nav-icon">calendar_month</span> Kalender</a>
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
          <div className="topbar">
            <h1><span className="material-symbols-rounded" style={{verticalAlign:'-4px',marginRight:'8px'}}>calendar_month</span>Kalender</h1>
            <div className="u-row-actions">
              <button id="prevMonth" className="u-btn u-btn--secondary u-btn--sm" data-tooltip="Bulan sebelumnya"><span className="material-symbols-rounded icon-sm">chevron_left</span> Prev</button>
              <button id="nextMonth" className="u-btn u-btn--secondary u-btn--sm" data-tooltip="Bulan berikutnya">Next <span className="material-symbols-rounded icon-sm">chevron_right</span></button>
            </div>
          </div>
          <h2 id="monthLabel"></h2>
          <div className="cal-legend">
            <span className="cal-legend-item" data-tooltip="Hari dengan pemasukan" data-tooltip-pos="bottom"><span className="cal-badge income">↑</span> Pemasukan</span>
            <span className="cal-legend-item" data-tooltip="Hari dengan pengeluaran" data-tooltip-pos="bottom"><span className="cal-badge expense">↓</span> Pengeluaran</span>
            <span className="cal-legend-item" data-tooltip="Income lebih besar dari expense" data-tooltip-pos="bottom"><span className="legend-box net-positive"></span> Net positif</span>
            <span className="cal-legend-item" data-tooltip="Expense lebih besar dari income" data-tooltip-pos="bottom"><span className="legend-box net-negative"></span> Net negatif</span>
          </div>
          <section id="calendarGrid" className="calendar-grid"></section>
        </main>
      </div>
      <div id="dayModal" className="u-modal-overlay">
        <div className="u-modal">
          <div className="u-modal__head">
            <h2 id="dayTitle" className="u-modal__title"></h2>
            <button id="closeDayModal" type="button" className="u-btn u-btn--icon" data-tooltip="Tutup"><span className="material-symbols-rounded icon-sm">close</span></button>
          </div>
          <div id="dayList"></div>
        </div>
      </div>
      <Script src="/assets/js/calendar.js" strategy="lazyOnload" />
    </>
  );
}
