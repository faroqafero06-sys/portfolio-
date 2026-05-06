# uFinance — Next.js App (PHP → Next.js + Auth)

Personal finance tracker dikonversi dari PHP Native + XAMPP ke **Next.js 14 App Router** dengan sistem login/register, data per-user, dan siap deploy ke Vercel.

---

## 📁 Struktur Project

```
kalender/
├── app/
│   ├── layout.jsx                      ← Root layout + logout button
│   ├── page.jsx                        ← Dashboard
│   ├── login/page.jsx                  ← ✨ Halaman Login
│   ├── register/page.jsx               ← ✨ Halaman Daftar Akun
│   ├── transactions/page.jsx
│   ├── calendar/page.jsx
│   ├── stats/page.jsx
│   ├── budget/page.jsx
│   ├── goals/page.jsx
│   └── api/
│       ├── auth/
│       │   ├── login/route.js          ← ✨ POST /api/auth/login
│       │   ├── register/route.js       ← ✨ POST /api/auth/register
│       │   └── logout/route.js         ← ✨ POST /api/auth/logout
│       ├── transactions/route.js
│       ├── categories/route.js
│       ├── goals/route.js
│       ├── periods/route.js
│       ├── recurring/route.js
│       ├── stats/route.js
│       ├── summary/route.js
│       └── calendar/route.js
├── lib/
│   ├── db.js                           ← mysql2 pool
│   └── auth.js                         ← ✨ JWT sign/verify (jose)
├── middleware.js                        ← ✨ JWT cookie auth, redirect ke /login
├── public/
│   ├── assets/js/                      ← JS files (api.js diupdate)
│   └── styles/                         ← CSS files (tidak diubah)
├── .env.local
├── jsconfig.json
├── next.config.js
├── vercel.json
├── schema.sql                          ← Setup DB awal
├── schema_update.sql                   ← Tabel financial_periods
└── schema_auth.sql                     ← ✨ Tabel users + user_id columns
```

---

## ⚙️ Setup Lokal

### 1. Install Node.js
Download dari: https://nodejs.org (pilih LTS, minimal v18)

### 2. Install dependencies
```bash
npm install
```

### 3. Setup `.env.local`
```env
DATABASE_URL=mysql://root:@127.0.0.1:3306/personal_finance
APP_SECRET=ganti_ini_string_rahasia_panjang
NEXT_PUBLIC_APP_SECRET=tidak_dipakai_lagi_tapi_tetap_isi
```
> ⚠️ **APP_SECRET** dipakai untuk signing JWT. Ganti dengan string random yang panjang.

### 4. Setup Database (urutan penting!)
```sql
-- 1. Buat DB dan tabel dasar
source schema.sql;

-- 2. Tambah tabel financial_periods
source schema_update.sql;

-- 3. Tambah tabel users + kolom user_id
source schema_auth.sql;
```

### 5. Jalankan dev server
```bash
npm run dev
```
Buka **http://localhost:3000** → otomatis redirect ke `/login`

---

## 🚀 Deploy ke Vercel

### 1. Siapkan MySQL Cloud
Rekomendasi:
- **Railway** → https://railway.app (paling mudah, ada free tier)
- **PlanetScale** → https://planetscale.com
- **Aiven** → https://aiven.io

Jalankan ketiga file SQL di cloud DB tersebut.

### 2. Push ke GitHub
```bash
git init
git add .
git commit -m "feat: uFinance Next.js + auth system"
git remote add origin https://github.com/USERNAME/ufinance.git
git push -u origin main
```

### 3. Deploy di Vercel
1. https://vercel.com → **Add New Project** → Import dari GitHub
2. Tambahkan **Environment Variables**:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | `mysql://user:pass@host:port/personal_finance` |
| `APP_SECRET` | string random panjang (min 32 karakter) |
| `NEXT_PUBLIC_APP_SECRET` | isi sama dengan APP_SECRET |

3. Klik **Deploy** ✅

---

## 🔐 Sistem Auth

```
[User buka /]
      ↓
[middleware.js cek JWT cookie]
      ↓ tidak ada / expired
[Redirect ke /login]
      ↓ isi form
[POST /api/auth/login]
      ↓ bcrypt verify password
[Set httpOnly cookie JWT (7 hari)]
      ↓
[Redirect ke /]
      ↓
[Semua /api/* → baca JWT dari cookie]
[Filter semua query WHERE user_id = ?]
```

- **Password**: di-hash dengan `bcrypt` (salt rounds: 12)
- **Session**: JWT disimpan di `httpOnly` cookie (tidak bisa diakses JS)
- **Multi-user**: setiap user hanya bisa lihat data miliknya sendiri
- **Logout**: hapus cookie → redirect `/login`

---

## 🔄 Ringkasan Perubahan dari PHP

| Yang Berubah | Detail |
|-------------|--------|
| `api.js` frontend | `API_BASE` → `/api`, hapus `X-App-Secret`, tambah `credentials:'same-origin'`, auto redirect 401 ke `/login` |
| Semua `route.js` | Konversi PDO → mysql2, tambah `WHERE user_id=?` di semua query |
| `middleware.js` | JWT cookie auth (bukan X-App-Secret lagi) |
| `lib/auth.js` | JWT sign/verify dengan `jose` |
| `lib/db.js` | mysql2 pool dengan named param support |
| CSS files | **Tidak diubah sama sekali** |
| JS files (selain api.js) | **Tidak diubah sama sekali** |
| SQL queries | **Tidak diubah**, hanya tambah `user_id` filter |

---

## 🗄️ Schema Order

```
1. schema.sql          → categories, transactions, goals, recurring_transactions
2. schema_update.sql   → financial_periods
3. schema_auth.sql     → users + ALTER TABLE tambah user_id ke semua tabel
```
