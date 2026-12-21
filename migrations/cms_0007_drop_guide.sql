-- What the panel's accounts saw of the tutorial and of „Co nowego” is kept in
-- each browser's localStorage only (src/editor/guide/storage.ts), so the table
-- from cms_0004_guide.sql goes, with its rows.
DROP TABLE IF EXISTS cms_guide_seen;
