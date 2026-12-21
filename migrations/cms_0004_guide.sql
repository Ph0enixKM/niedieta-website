-- What each panel account has seen of the tutorial and of „Co nowego”
-- (src/editor/guide): one row per entry, with the version shown. Accounts are
-- shared within a role, so the row is per role (`admin`, `dev`), not per person.
-- A version different from the one in code counts as unseen.
CREATE TABLE IF NOT EXISTS cms_guide_seen (
  role TEXT NOT NULL,
  -- `tutorial` or `news`.
  kind TEXT NOT NULL,
  id TEXT NOT NULL,
  version INTEGER NOT NULL,
  seen_at TEXT NOT NULL,
  PRIMARY KEY (role, kind, id)
) WITHOUT ROWID;
