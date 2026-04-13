-- 20260406_update_admin_password_to_bcrypt.sql

UPDATE admins 
SET password_hash = '$2b$10$PeX2CHocI4mvfl2wnXN/F.OmPqTfCcAQLUPwUwoq6q.vHu.mQ6JWm'
WHERE username = 'admin';