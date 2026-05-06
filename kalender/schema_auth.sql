-- Jalankan setelah schema.sql dan schema_update.sql

USE personal_finance;

-- Tabel users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tambah user_id ke tabel yang ada
ALTER TABLE transactions
  ADD COLUMN IF NOT EXISTS user_id INT NULL AFTER id,
  ADD CONSTRAINT fk_tx_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE goals
  ADD COLUMN IF NOT EXISTS user_id INT NULL AFTER id,
  ADD CONSTRAINT fk_goals_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE financial_periods
  ADD COLUMN IF NOT EXISTS user_id INT NULL AFTER id,
  ADD CONSTRAINT fk_periods_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE recurring_transactions
  ADD COLUMN IF NOT EXISTS user_id INT NULL AFTER id,
  ADD CONSTRAINT fk_recurring_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Index untuk query per-user
CREATE INDEX IF NOT EXISTS idx_tx_user ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_goals_user ON goals(user_id);
CREATE INDEX IF NOT EXISTS idx_periods_user ON financial_periods(user_id);
