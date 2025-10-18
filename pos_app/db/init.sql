CREATE TABLE IF NOT EXISTS tickets (
  id SERIAL PRIMARY KEY,
  plate VARCHAR(100) NOT NULL,
  checkin_time TIMESTAMP NOT NULL,
  checkout_time TIMESTAMP NULL,
  price BIGINT NULL,
  finished BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_tickets_plate_finished ON tickets(plate, finished);

-- Prevent two active (finished = false) rows for the same plate at the DB level
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname = current_schema() AND indexname = 'idx_unique_plate_active'
  ) THEN
    EXECUTE 'CREATE UNIQUE INDEX idx_unique_plate_active ON tickets (plate) WHERE NOT finished';
  END IF;
END$$;

-- Ensure ticket_number uniqueness
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname = current_schema() AND indexname = 'idx_tickets_ticket_number_unique'
  ) THEN
    EXECUTE 'CREATE UNIQUE INDEX idx_tickets_ticket_number_unique ON tickets (ticket_number)';
  END IF;
END$$;

-- optional metadata fields
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS owner_name VARCHAR(255);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS phone VARCHAR(100);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS vehicle_type VARCHAR(100);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS slot VARCHAR(100);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS remarks TEXT;
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS cashier_name VARCHAR(255);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS payment_method VARCHAR(100);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS ticket_number VARCHAR(255);
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS amount_paid BIGINT;
ALTER TABLE tickets ADD COLUMN IF NOT EXISTS change_amount BIGINT;

-- transactions table stores finished transactions for reporting/records
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  ticket_id BIGINT,
  ticket_number VARCHAR(255),
  plate VARCHAR(100),
  checkin_time TIMESTAMP,
  checkout_time TIMESTAMP,
  price BIGINT,
  amount_paid BIGINT,
  change_amount BIGINT,
  owner_name VARCHAR(255),
  phone VARCHAR(100),
  vehicle_type VARCHAR(100),
  slot VARCHAR(100),
  remarks TEXT,
  cashier_name VARCHAR(255),
  payment_method VARCHAR(100),
  created_at TIMESTAMP
);
