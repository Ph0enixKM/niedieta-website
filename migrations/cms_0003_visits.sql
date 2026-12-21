-- Visit statistics, counted by the Worker without cookies (src/server/visits.ts).
-- One row per day (Europe/Warsaw), page address and kind of visit: a page view
-- costs one row written, a visitor's first view of the day one more.
CREATE TABLE IF NOT EXISTS cms_visits (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  -- `direct`, `internal` or the referring host without www (e.g. google.com).
  source TEXT NOT NULL,
  -- `desktop`, `mobile` or `tablet`.
  device TEXT NOT NULL,
  -- ISO 3166 code from Cloudflare, '' when unknown.
  country TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  -- First views of the day by a visitor, so a day's visitors are SUM(visitors).
  visitors INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path, source, device, country)
) WITHOUT ROWID;

-- Who was already counted today: a hash of a daily random salt, the address
-- and the browser. The salt (cms_meta `visit_salt:<day>`) and these rows are
-- deleted the next day, so a visitor cannot be followed from day to day.
CREATE TABLE IF NOT EXISTS cms_visitors (
  day TEXT NOT NULL,
  hash TEXT NOT NULL,
  PRIMARY KEY (day, hash)
) WITHOUT ROWID;
