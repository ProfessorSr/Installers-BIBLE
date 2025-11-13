-- Initial schema placeholder for Installers BIBLE

-- Vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  make text NOT NULL,
  model text NOT NULL,
  year int NOT NULL,
  trim text,
  created_at timestamptz DEFAULT now()
);

-- Basic jobs table
CREATE TABLE IF NOT EXISTS install_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id uuid REFERENCES vehicles(id),
  customer_name text NOT NULL,
  scheduled_for timestamptz,
  status text NOT NULL DEFAULT 'scheduled',
  work_summary text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
