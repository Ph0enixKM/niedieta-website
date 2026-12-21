-- Content migrations (the site's content-migrations.ts) already applied to
-- this database. The Worker applies pending ones once after a deploy
-- (src/server/migrations.ts); the build applies them in memory before it
-- checks the content against the code.
CREATE TABLE IF NOT EXISTS cms_content_migrations (
  id TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
