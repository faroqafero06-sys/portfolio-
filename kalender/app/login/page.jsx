export const metadata = {
  title: 'uFinance — Login',
  description: 'Masuk ke akun uFinance kamu',
};

export default function LoginPage() {
  return (
    <>
      <div className="auth-shell">
        <div className="auth-card">
          {/* Brand */}
          <div className="auth-brand">
            <div className="brand-icon" style={{width:'48px',height:'48px',marginBottom:'0'}}>
              <span className="material-symbols-rounded" style={{fontSize:'26px',color:'#fff'}}>account_balance_wallet</span>
            </div>
            <div>
              <h1 className="auth-title">uFinance</h1>
              <p className="auth-subtitle">Personal Finance Tracker</p>
            </div>
          </div>

          <div className="auth-divider"></div>

          <h2 className="auth-heading">Selamat datang kembali 👋</h2>
          <p className="auth-desc">Masuk untuk melanjutkan kelola keuangan kamu</p>

          {/* Error alert */}
          <div id="loginError" className="auth-alert auth-alert--error" hidden></div>

          {/* Form */}
          <form id="loginForm" className="auth-form" autoComplete="on">
            <div className="auth-field">
              <label className="auth-label" htmlFor="loginInput">Username atau Email</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">person</span>
                <input id="loginInput" name="login" type="text" className="auth-input" placeholder="username atau email@kamu.com" autoComplete="username" required />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="loginPassword">Password</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">lock</span>
                <input id="loginPassword" name="password" type="password" className="auth-input" placeholder="••••••••" autoComplete="current-password" required />
                <button type="button" id="toggleLoginPwd" className="auth-eye-btn" tabIndex="-1">
                  <span className="material-symbols-rounded" style={{fontSize:'18px'}}>visibility</span>
                </button>
              </div>
            </div>

            <button id="loginBtn" type="submit" className="u-btn u-btn--primary auth-submit">
              <span className="material-symbols-rounded icon-sm">login</span>
              Masuk
            </button>
          </form>

          <p className="auth-switch">
            Belum punya akun? <a href="/register" className="auth-link">Daftar sekarang</a>
          </p>
        </div>

        {/* Decorative background blobs */}
        <div className="auth-blob auth-blob--1"></div>
        <div className="auth-blob auth-blob--2"></div>
      </div>

      {/* Auth styles */}
      <style>{`
        .auth-shell {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg);
          padding: 24px;
          position: relative;
          overflow: hidden;
        }
        .auth-blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
          pointer-events: none;
          z-index: 0;
        }
        .auth-blob--1 {
          width: 500px; height: 500px;
          background: var(--primary);
          top: -150px; right: -100px;
        }
        .auth-blob--2 {
          width: 400px; height: 400px;
          background: var(--secondary);
          bottom: -100px; left: -80px;
        }
        .auth-card {
          background: var(--surface);
          border-radius: var(--radius-lg);
          padding: 40px 36px;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border);
          position: relative;
          z-index: 1;
          animation: fadeIn 0.4s ease;
        }
        .auth-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }
        .auth-title {
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--primary);
          margin: 0;
          line-height: 1;
        }
        .auth-subtitle {
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          margin: 2px 0 0;
        }
        .auth-divider {
          height: 1px;
          background: var(--border);
          margin: 0 0 24px;
        }
        .auth-heading {
          font-size: var(--font-size-xl);
          font-weight: 700;
          margin: 0 0 6px;
          color: var(--text-primary);
        }
        .auth-desc {
          font-size: var(--font-size-base);
          color: var(--text-secondary);
          margin: 0 0 24px;
        }
        .auth-form { display: flex; flex-direction: column; gap: 16px; }
        .auth-field { display: flex; flex-direction: column; gap: 6px; }
        .auth-label {
          font-size: var(--font-size-base);
          font-weight: 600;
          color: var(--text-secondary);
        }
        .auth-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .auth-input-icon {
          position: absolute;
          left: 14px;
          font-size: 18px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .auth-input {
          width: 100%;
          padding: 13px 44px 13px 42px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          background: var(--surface-alt);
          color: var(--text-primary);
          font-family: var(--font-main);
          font-size: var(--font-size-md);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .auth-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(255,45,120,0.1);
        }
        .auth-eye-btn {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
          padding: 4px;
          display: flex;
          align-items: center;
        }
        .auth-eye-btn:hover { color: var(--primary); }
        .auth-submit {
          margin-top: 8px;
          width: 100%;
          justify-content: center;
          font-size: var(--font-size-md);
          min-height: 48px;
        }
        .auth-switch {
          text-align: center;
          font-size: var(--font-size-base);
          color: var(--text-secondary);
          margin: 20px 0 0;
        }
        .auth-link {
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
        }
        .auth-link:hover { text-decoration: underline; }
        .auth-alert {
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          font-size: var(--font-size-base);
          font-weight: 500;
          margin-bottom: 8px;
        }
        .auth-alert--error {
          background: var(--color-expense-bg);
          color: var(--color-expense-text);
          border: 1px solid rgba(239,68,68,0.2);
        }
        .auth-alert--success {
          background: var(--color-income-bg);
          color: var(--color-income-text);
          border: 1px solid rgba(16,185,129,0.2);
        }
        .auth-spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* Login script */}
      <script dangerouslySetInnerHTML={{__html: `
        document.addEventListener('DOMContentLoaded', function() {
          // Toggle password visibility
          var toggleBtn = document.getElementById('toggleLoginPwd');
          var pwdInput  = document.getElementById('loginPassword');
          if (toggleBtn && pwdInput) {
            toggleBtn.addEventListener('click', function() {
              var icon = toggleBtn.querySelector('.material-symbols-rounded');
              if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                icon.textContent = 'visibility_off';
              } else {
                pwdInput.type = 'password';
                icon.textContent = 'visibility';
              }
            });
          }

          // Form submit
          var form    = document.getElementById('loginForm');
          var errDiv  = document.getElementById('loginError');
          var btn     = document.getElementById('loginBtn');

          form.addEventListener('submit', async function(e) {
            e.preventDefault();
            errDiv.hidden = true;
            btn.disabled  = true;
            btn.innerHTML = '<span class="auth-spinner"></span> Memproses...';

            try {
              var res  = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  login:    document.getElementById('loginInput').value.trim(),
                  password: document.getElementById('loginPassword').value,
                }),
              });
              var data = await res.json();
              if (data.status === 'success') {
                var params = new URLSearchParams(window.location.search);
                window.location.href = params.get('redirect') || '/';
              } else {
                errDiv.textContent = data.message || 'Login gagal.';
                errDiv.hidden = false;
                btn.disabled  = false;
                btn.innerHTML = '<span class="material-symbols-rounded icon-sm">login</span> Masuk';
              }
            } catch(err) {
              errDiv.textContent = 'Terjadi kesalahan. Coba lagi.';
              errDiv.hidden = false;
              btn.disabled  = false;
              btn.innerHTML = '<span class="material-symbols-rounded icon-sm">login</span> Masuk';
            }
          });
        });
      `}} />
    </>
  );
}
