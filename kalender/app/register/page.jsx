export const metadata = {
  title: 'uFinance — Daftar Akun',
  description: 'Buat akun uFinance baru',
};

export default function RegisterPage() {
  return (
    <>
      <div className="auth-shell">
        <div className="auth-card">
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

          <h2 className="auth-heading">Buat akun baru ✨</h2>
          <p className="auth-desc">Mulai tracking keuangan kamu sekarang, gratis!</p>

          <div id="registerError" className="auth-alert auth-alert--error" hidden></div>

          <form id="registerForm" className="auth-form" autoComplete="off">
            <div className="auth-field">
              <label className="auth-label" htmlFor="regUsername">Username</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">person</span>
                <input id="regUsername" name="username" type="text" className="auth-input"
                  placeholder="min. 3 karakter" autoComplete="username" required minLength={3} maxLength={50} />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="regEmail">Email</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">email</span>
                <input id="regEmail" name="email" type="email" className="auth-input"
                  placeholder="email@kamu.com" autoComplete="email" required />
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="regPassword">Password</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">lock</span>
                <input id="regPassword" name="password" type="password" className="auth-input"
                  placeholder="min. 6 karakter" autoComplete="new-password" required minLength={6} />
                <button type="button" id="toggleRegPwd" className="auth-eye-btn" tabIndex="-1">
                  <span className="material-symbols-rounded" style={{fontSize:'18px'}}>visibility</span>
                </button>
              </div>
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="regConfirm">Konfirmasi Password</label>
              <div className="auth-input-wrap">
                <span className="material-symbols-rounded auth-input-icon">lock_reset</span>
                <input id="regConfirm" name="confirm" type="password" className="auth-input"
                  placeholder="ulangi password" autoComplete="new-password" required minLength={6} />
              </div>
            </div>

            <button id="registerBtn" type="submit" className="u-btn u-btn--primary auth-submit">
              <span className="material-symbols-rounded icon-sm">person_add</span>
              Buat Akun
            </button>
          </form>

          <p className="auth-switch">
            Sudah punya akun? <a href="/login" className="auth-link">Masuk sekarang</a>
          </p>
        </div>
        <div className="auth-blob auth-blob--1"></div>
        <div className="auth-blob auth-blob--2"></div>
      </div>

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
        .auth-blob--1 { width:500px;height:500px;background:var(--secondary);top:-150px;left:-100px; }
        .auth-blob--2 { width:400px;height:400px;background:var(--primary);bottom:-100px;right:-80px; }
        .auth-card {
          background: var(--surface);
          border-radius: var(--radius-lg);
          padding: 40px 36px;
          width: 100%;
          max-width: 440px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border);
          position: relative;
          z-index: 1;
          animation: fadeIn 0.4s ease;
        }
        .auth-brand { display:flex;align-items:center;gap:14px;margin-bottom:24px; }
        .auth-title { font-size:var(--font-size-xl);font-weight:800;color:var(--primary);margin:0;line-height:1; }
        .auth-subtitle { font-size:var(--font-size-sm);color:var(--text-muted);margin:2px 0 0; }
        .auth-divider { height:1px;background:var(--border);margin:0 0 24px; }
        .auth-heading { font-size:var(--font-size-xl);font-weight:700;margin:0 0 6px;color:var(--text-primary); }
        .auth-desc { font-size:var(--font-size-base);color:var(--text-secondary);margin:0 0 24px; }
        .auth-form { display:flex;flex-direction:column;gap:14px; }
        .auth-field { display:flex;flex-direction:column;gap:6px; }
        .auth-label { font-size:var(--font-size-base);font-weight:600;color:var(--text-secondary); }
        .auth-input-wrap { position:relative;display:flex;align-items:center; }
        .auth-input-icon { position:absolute;left:14px;font-size:18px;color:var(--text-muted);pointer-events:none; }
        .auth-input {
          width:100%;padding:13px 44px 13px 42px;
          border:1px solid var(--border);border-radius:var(--radius-sm);
          background:var(--surface-alt);color:var(--text-primary);
          font-family:var(--font-main);font-size:var(--font-size-md);
          outline:none;transition:border-color 0.2s,box-shadow 0.2s;
        }
        .auth-input:focus { border-color:var(--primary);box-shadow:0 0 0 3px rgba(255,45,120,0.1); }
        .auth-eye-btn { position:absolute;right:12px;background:none;border:none;cursor:pointer;color:var(--text-muted);padding:4px;display:flex;align-items:center; }
        .auth-eye-btn:hover { color:var(--primary); }
        .auth-submit { margin-top:8px;width:100%;justify-content:center;font-size:var(--font-size-md);min-height:48px; }
        .auth-switch { text-align:center;font-size:var(--font-size-base);color:var(--text-secondary);margin:20px 0 0; }
        .auth-link { color:var(--primary);font-weight:600;text-decoration:none; }
        .auth-link:hover { text-decoration:underline; }
        .auth-alert { padding:12px 16px;border-radius:var(--radius-sm);font-size:var(--font-size-base);font-weight:500;margin-bottom:8px; }
        .auth-alert--error { background:var(--color-expense-bg);color:var(--color-expense-text);border:1px solid rgba(239,68,68,0.2); }
        .auth-spinner { width:18px;height:18px;border:2px solid rgba(255,255,255,0.4);border-top-color:#fff;border-radius:50%;animation:spin 0.7s linear infinite;display:inline-block; }
        @keyframes spin { to { transform:rotate(360deg); } }
      `}</style>

      <script dangerouslySetInnerHTML={{__html: `
        document.addEventListener('DOMContentLoaded', function() {
          var toggleBtn = document.getElementById('toggleRegPwd');
          var pwdInput  = document.getElementById('regPassword');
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

          var form    = document.getElementById('registerForm');
          var errDiv  = document.getElementById('registerError');
          var btn     = document.getElementById('registerBtn');

          form.addEventListener('submit', async function(e) {
            e.preventDefault();
            errDiv.hidden = true;

            var password = document.getElementById('regPassword').value;
            var confirm  = document.getElementById('regConfirm').value;
            if (password !== confirm) {
              errDiv.textContent = 'Password dan konfirmasi password tidak cocok.';
              errDiv.hidden = false;
              return;
            }

            btn.disabled  = true;
            btn.innerHTML = '<span class="auth-spinner"></span> Membuat akun...';

            try {
              var res  = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  username: document.getElementById('regUsername').value.trim(),
                  email:    document.getElementById('regEmail').value.trim(),
                  password: password,
                }),
              });
              var data = await res.json();
              if (data.status === 'success') {
                window.location.href = '/';
              } else {
                errDiv.textContent = data.message || 'Registrasi gagal.';
                errDiv.hidden = false;
                btn.disabled  = false;
                btn.innerHTML = '<span class="material-symbols-rounded icon-sm">person_add</span> Buat Akun';
              }
            } catch(err) {
              errDiv.textContent = 'Terjadi kesalahan. Coba lagi.';
              errDiv.hidden = false;
              btn.disabled  = false;
              btn.innerHTML = '<span class="material-symbols-rounded icon-sm">person_add</span> Buat Akun';
            }
          });
        });
      `}} />
    </>
  );
}
