CREATE TABLE IF NOT EXISTS simulations (
  id              BIGSERIAL PRIMARY KEY,
  client_name     VARCHAR(120)  NOT NULL,
  loan_amount     NUMERIC(15,2) NOT NULL CHECK (loan_amount > 0),
  interest_rate   NUMERIC(6,2)  NOT NULL CHECK (interest_rate > 0),
  term_months     INTEGER       NOT NULL CHECK (term_months > 0),
  monthly_payment NUMERIC(15,2) NOT NULL,
  total_interest  NUMERIC(15,2) NOT NULL,
  total_payment   NUMERIC(15,2) NOT NULL,
  created_at      TIMESTAMP     NOT NULL
);
