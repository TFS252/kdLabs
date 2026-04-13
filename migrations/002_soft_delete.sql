
-- -- ══════════════════════════════════════════════════════════
-- -- MachineReq Full Migration
-- -- Run: mysql -u root -p machine_req_db < lib/migration.sql
-- -- ══════════════════════════════════════════════════════════
-- USE machine_req_db;

-- -- categories
-- ALTER TABLE categories
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_cat_deleted (is_deleted);

-- -- subcategories
-- ALTER TABLE subcategories
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_sub_deleted (is_deleted);

-- -- products
-- ALTER TABLE products
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_prod_deleted (is_deleted);

-- -- blogs
-- ALTER TABLE blogs
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD COLUMN IF NOT EXISTS is_active  TINYINT(1) DEFAULT 1,
--   ADD INDEX IF NOT EXISTS idx_blog_deleted (is_deleted);

-- -- content
-- ALTER TABLE content
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD COLUMN IF NOT EXISTS is_active  TINYINT(1) DEFAULT 1,
--   ADD INDEX IF NOT EXISTS idx_content_deleted (is_deleted);

-- -- reviews
-- ALTER TABLE reviews
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_review_deleted (is_deleted);

-- -- testimonials
-- ALTER TABLE testimonials
--   ADD COLUMN IF NOT EXISTS is_deleted TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_test_deleted (is_deleted);

-- -- requests → enquiries (modify in place, keep table name)
-- ALTER TABLE requests
--   MODIFY COLUMN status ENUM('pending','completed','rejected') DEFAULT 'pending',
--   CHANGE COLUMN IF EXISTS description message TEXT,
--   ADD COLUMN IF NOT EXISTS message        TEXT DEFAULT NULL,
--   ADD COLUMN IF NOT EXISTS admin_notes    TEXT DEFAULT NULL,
--   ADD COLUMN IF NOT EXISTS admin_updated_at TIMESTAMP DEFAULT NULL,
--   ADD COLUMN IF NOT EXISTS is_deleted     TINYINT(1) DEFAULT 0,
--   ADD INDEX IF NOT EXISTS idx_req_deleted (is_deleted),
--   ADD INDEX IF NOT EXISTS idx_req_status  (status, is_deleted);

-- -- Migrate old status values
-- UPDATE requests SET status = 'pending'   WHERE status = 'new'     AND is_deleted = 0;
-- UPDATE requests SET status = 'pending'   WHERE status = 'read'    AND is_deleted = 0;
-- UPDATE requests SET status = 'completed' WHERE status = 'replied' AND is_deleted = 0;

-- SELECT 'Migration complete!' AS result;



USE machine_req_db;

SET FOREIGN_KEY_CHECKS = 0;

-- =============================
-- categories
-- =============================
ALTER TABLE categories
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

CREATE INDEX idx_cat_deleted ON categories(is_deleted);

-- =============================
-- subcategories
-- =============================
ALTER TABLE subcategories
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

CREATE INDEX idx_sub_deleted ON subcategories(is_deleted);

-- =============================
-- products
-- =============================
ALTER TABLE products
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

CREATE INDEX idx_prod_deleted ON products(is_deleted);

-- =============================
-- blogs
-- =============================
ALTER TABLE blogs
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1;

CREATE INDEX idx_blog_deleted ON blogs(is_deleted);

-- =============================
-- content
-- =============================
ALTER TABLE content
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1;

CREATE INDEX idx_content_deleted ON content(is_deleted);

-- =============================
-- reviews
-- =============================
ALTER TABLE reviews
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

CREATE INDEX idx_review_deleted ON reviews(is_deleted);

-- =============================
-- testimonials
-- =============================
ALTER TABLE testimonials
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

CREATE INDEX idx_test_deleted ON testimonials(is_deleted);

-- =============================
-- requests (ENQUIRY UPGRADE)
-- =============================

-- Step 1: Add new columns first
ALTER TABLE requests
  ADD COLUMN message TEXT,
  ADD COLUMN admin_notes TEXT,
  ADD COLUMN admin_updated_at TIMESTAMP NULL,
  ADD COLUMN is_deleted TINYINT(1) DEFAULT 0;

-- Step 2: Copy old description → message
UPDATE requests SET message = description WHERE message IS NULL;

-- Step 3: Modify ENUM safely
ALTER TABLE requests
  MODIFY COLUMN status ENUM('pending','completed','rejected') DEFAULT 'pending';

-- Step 4: Drop old description column (optional)
ALTER TABLE requests DROP COLUMN description;

-- Step 5: Indexes
CREATE INDEX idx_req_deleted ON requests(is_deleted);
CREATE INDEX idx_req_status ON requests(status, is_deleted);

-- =============================
-- STATUS MIGRATION
-- =============================
UPDATE requests SET status = 'pending'   WHERE status IN ('new','read') AND is_deleted = 0;
UPDATE requests SET status = 'completed' WHERE status = 'replied' AND is_deleted = 0;

SET FOREIGN_KEY_CHECKS = 1;

SELECT 'Migration complete!' AS result;

