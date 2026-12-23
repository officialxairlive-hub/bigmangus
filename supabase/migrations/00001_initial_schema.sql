-- Big Man Guns E-Commerce Schema
-- Run this in your Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Categories
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  prefix_code TEXT NOT NULL UNIQUE, -- e.g., 'H' for Holsters
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Products
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  company_prefix TEXT NOT NULL, -- e.g., 'M' for a specific company
  sku_code TEXT UNIQUE, -- Auto-generated like B-H-M-01
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  stock INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Auto-Generate SKU Code Trigger
CREATE OR REPLACE FUNCTION generate_sku_code()
RETURNS TRIGGER AS $$
DECLARE
  cat_prefix TEXT;
  seq_num INT;
BEGIN
  -- Get category prefix
  SELECT prefix_code INTO cat_prefix FROM categories WHERE id = NEW.category_id;
  
  -- Count existing products in this category with same company prefix to generate sequence
  SELECT COUNT(*) + 1 INTO seq_num FROM products 
  WHERE category_id = NEW.category_id AND company_prefix = NEW.company_prefix;
  
  -- Format: B-[CategoryPrefix]-[CompanyPrefix]-[Sequence]
  -- Example: B-H-M-01
  NEW.sku_code := 'B-' || cat_prefix || '-' || NEW.company_prefix || '-' || LPAD(seq_num::TEXT, 2, '0');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_generate_sku
BEFORE INSERT ON products
FOR EACH ROW
EXECUTE FUNCTION generate_sku_code();

-- 4. Orders
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id), -- Linked to Supabase Auth
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, paid, shipped, delivered, cancelled
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Order Items
CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INT NOT NULL,
  price_at_time DECIMAL(10, 2) NOT NULL
);
