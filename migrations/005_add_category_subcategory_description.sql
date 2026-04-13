-- =========================================
-- Migration: 005_add_category_subcategory_description.sql
-- =========================================

-- =============================
-- Categories
-- =============================
ALTER TABLE categories
  ADD COLUMN description TEXT,
  ADD COLUMN meta_title VARCHAR(255),
  ADD COLUMN meta_description TEXT;

-- =============================
-- Subcategories
-- =============================
ALTER TABLE subcategories
  ADD COLUMN description TEXT;

-- =============================
-- Products (improvement)
-- =============================
ALTER TABLE products
  ADD COLUMN short_description VARCHAR(500);

-- =============================
-- Done
-- =============================
SELECT 'Migration 005 completed successfully!' AS result;