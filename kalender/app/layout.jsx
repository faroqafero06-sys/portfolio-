import Script from 'next/script';

export const metadata = {
  title: 'uFinance — Personal Finance Tracker',
  description: 'Track your income, expenses, budget, and financial goals with uFinance.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/styles/tokens.css" />
        <link rel="stylesheet" href="/styles/components.css" />
        <link rel="stylesheet" href="/styles/layout.css" />
      </head>
      <body>
        {children}
        <Script src="/assets/js/api.js" strategy="beforeInteractive" />
        <Script src="/assets/js/theme.js" strategy="beforeInteractive" />
        {/* Inject logout button into every sidebar-footer */}
        <Script id="sidebar-logout" strategy="lazyOnload" dangerouslySetInnerHTML={{__html: `
          document.addEventListener('DOMContentLoaded', function() {
            var footer = document.querySelector('.sidebar-footer');
            if (!footer) return;
            var btn = document.createElement('button');
            btn.className = 'theme-switch';
            btn.style.cssText = 'color:var(--color-expense);border-color:rgba(239,68,68,0.3);margin-top:4px;';
            btn.innerHTML = '<span class="theme-switch-label">Logout</span><span class="material-symbols-rounded" style="font-size:18px">logout</span>';
            btn.addEventListener('click', async function() {
              if (!confirm('Logout dari uFinance?')) return;
              await fetch('/api/auth/logout', { method:'POST', credentials:'same-origin' });
              window.location.href = '/login';
            });
            footer.appendChild(btn);
          });
        `}} />
      </body>
    </html>
  );
}
