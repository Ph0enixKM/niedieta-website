-- Visit statistics count page views only (src/server/visits.ts): no IP address
-- and no hash of one, so nothing in them points at a person. Drops what the
-- "visitors" figure needed: the day's hashes, the daily salts and the column.
DROP TABLE IF EXISTS cms_visitors;
DELETE FROM cms_meta WHERE key LIKE 'visit_salt:%';
ALTER TABLE cms_visits DROP COLUMN visitors;
