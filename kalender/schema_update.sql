USE personal_finance;

CREATE TABLE IF NOT EXISTS financial_periods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_days INT NOT NULL,
  budget_mode ENUM('auto', 'manual') NOT NULL DEFAULT 'auto',
  daily_budget DECIMAL(15,2) NULL,
  linked_income_id INT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_dates CHECK (end_date > start_date),
  CONSTRAINT chk_days CHECK (total_days > 0),
  CONSTRAINT chk_budget CHECK (daily_budget IS NULL OR daily_budget >= 0),
  FOREIGN KEY (linked_income_id) REFERENCES transactions(id) ON DELETE SET NULL
);

CREATE INDEX idx_financial_periods_active ON financial_periods (is_active);
CREATE INDEX idx_financial_periods_dates ON financial_periods (start_date, end_date);
