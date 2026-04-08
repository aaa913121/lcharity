-- Campaigns (專案)
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  target_amount DECIMAL(12, 2),
  current_amount DECIMAL(12, 2) DEFAULT 0,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT true,
  receipt_prefix VARCHAR(50), -- 勸募文號字軌前綴
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Donors (捐贈者)
CREATE TABLE donors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id UUID, -- References auth.users(id) - assuming Supabase Auth
  identity_type VARCHAR(50) NOT NULL, -- 'INDIVIDUAL', 'CORPORATE', 'FOREIGNER', 'ANONYMOUS'
  name VARCHAR(255),
  tax_id VARCHAR(255), -- 身分證字號或統編
  phone VARCHAR(50),
  email VARCHAR(255),
  address TEXT,
  line_uid VARCHAR(255) UNIQUE, -- Line Login UID
  preferences JSONB, -- 接收勸募訊息偏好等
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Donations (捐款)
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id UUID REFERENCES donors(id),
  campaign_id UUID REFERENCES campaigns(id),
  amount DECIMAL(12, 2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL, -- 'CREDIT_CARD', 'VIRTUAL_ATM', 'LINE_PAY', 'OFFLINE_TRANSFER'
  status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED'
  transaction_id VARCHAR(255) UNIQUE, -- 金流平台交易序號
  recurring BOOLEAN DEFAULT false,
  offline_transfer_proof TEXT, -- 實體轉帳憑證URL
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Receipts (收據)
CREATE TABLE receipts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id UUID REFERENCES donations(id) UNIQUE,
  receipt_no VARCHAR(100) UNIQUE NOT NULL,
  issue_date DATE NOT NULL,
  is_uploaded_tax BOOLEAN DEFAULT false, -- 是否已上傳財政部
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Material Requests (物資需求看板 - Wish List)
CREATE TABLE material_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID REFERENCES campaigns(id),
  item_name VARCHAR(255) NOT NULL,
  description TEXT,
  target_qty INTEGER NOT NULL,
  current_qty INTEGER DEFAULT 0,
  unit VARCHAR(50),
  is_urgent BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Material Donations (物資捐贈)
CREATE TABLE material_donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID REFERENCES material_requests(id),
  donor_id UUID REFERENCES donors(id),
  quantity INTEGER NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'PENDING_REVIEW', -- 'PENDING_REVIEW', 'APPROVED', 'REJECTED', 'SHIPPED', 'RECEIVED'
  images JSONB, -- 捐贈者上傳的照片
  logistics_code VARCHAR(100), -- 物流追蹤碼
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_donors_line_uid ON donors(line_uid);
CREATE INDEX idx_donations_status_campaign ON donations(status, campaign_id);
CREATE INDEX idx_material_requests_active ON material_requests(is_active) WHERE is_active = true;

-- Update trigger for campaign current_amount
CREATE OR REPLACE FUNCTION update_campaign_amount()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'SUCCESS' AND (OLD.status IS NULL OR OLD.status != 'SUCCESS') THEN
    UPDATE campaigns
    SET current_amount = current_amount + NEW.amount
    WHERE id = NEW.campaign_id;
  ELSIF NEW.status = 'REFUNDED' AND OLD.status = 'SUCCESS' THEN
    UPDATE campaigns
    SET current_amount = current_amount - NEW.amount
    WHERE id = NEW.campaign_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_donation_status_change
AFTER UPDATE OF status ON donations
FOR EACH ROW
EXECUTE FUNCTION update_campaign_amount();

-- RLS Setup (Basic)
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public campaigns are viewable by everyone." ON campaigns FOR SELECT USING (is_active = true);

ALTER TABLE material_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public material requests are viewable by everyone." ON material_requests FOR SELECT USING (is_active = true);

ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile." ON donors FOR SELECT USING (auth_id = auth.uid());
CREATE POLICY "Users can update their own profile." ON donors FOR UPDATE USING (auth_id = auth.uid());

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own donations." ON donations FOR SELECT USING (donor_id IN (SELECT id FROM donors WHERE auth_id = auth.uid()));

ALTER TABLE material_donations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own material donations." ON material_donations FOR SELECT USING (donor_id IN (SELECT id FROM donors WHERE auth_id = auth.uid()));

ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own receipts." ON receipts FOR SELECT USING (donation_id IN (SELECT id FROM donations WHERE donor_id IN (SELECT id FROM donors WHERE auth_id = auth.uid())));
