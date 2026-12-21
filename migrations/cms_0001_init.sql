-- BizID CMS: everything the client publishes, in D1 (`node:sqlite` in `cms dev`).
-- No git commits: the site repository only holds code and the starting
-- content (`content/*.json`), which the rows of cms_content override key by key.
-- Every table is prefixed with cms_ so site modules can add their own next to them.

-- Published pages, menus, globals and settings, one row per content key
-- (`site`, `menus`, `globals`, `page:<id>`). A deleted page is `{"deleted":true}`,
-- so the same page in the starting content does not come back.
CREATE TABLE IF NOT EXISTS cms_content (
  key TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  -- Hash of the same key in the starting content when the client published it.
  -- The build compares it with the files: a developer's later change to a file
  -- the client overrides would not show, and the build says so.
  seed_hash TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Unpublished edits, one row per content key.
CREATE TABLE IF NOT EXISTS cms_drafts (
  key TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Blog posts.
CREATE TABLE IF NOT EXISTS cms_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'publish')),
  excerpt TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  -- JSON array of category ids from the site's code.
  categories TEXT NOT NULL DEFAULT '[]',
  -- JSON image ({ src, alt, width, height }) or NULL.
  cover TEXT,
  summary TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  -- JSON array of strings.
  seo_keywords TEXT NOT NULL DEFAULT '[]',
  focus_keyword TEXT NOT NULL DEFAULT '',
  -- JSON document of rows > columns > blocks, see src/blog/content.ts.
  content TEXT NOT NULL DEFAULT '{"version":1,"rows":[]}',
  -- Set by imports (e.g. from WordPress), so importing again updates the post.
  import_id TEXT UNIQUE,
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS cms_posts_visible ON cms_posts (status, published_at DESC);

-- Uploaded images (WebP); the file itself is in KV (binding MEDIA) under
-- `media:<key>` and is served at /media/<key>. The build copies them into the
-- static files, so after a deploy they no longer go through the Worker.
CREATE TABLE IF NOT EXISTS cms_media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  hash TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL,
  original_name TEXT NOT NULL DEFAULT '',
  width INTEGER,
  height INTEGER,
  size INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Pages rendered by the panel after a publish, for the build that is live
-- (`build_id`): the HTML links that build's hashed JS and CSS. The Worker
-- serves them, cached, until the next build bakes the same content into
-- static files and starts with no rows of its own. A row with `location` is
-- a redirect; `status` 404 marks a deleted page.
CREATE TABLE IF NOT EXISTS cms_rendered (
  build_id TEXT NOT NULL,
  path TEXT NOT NULL,
  -- cms_meta.content_version the page was rendered from.
  version INTEGER NOT NULL,
  status INTEGER NOT NULL DEFAULT 200,
  location TEXT,
  html TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (build_id, path)
);

-- Publication history: one row per publish (or per saved visible post), with
-- every changed key's value before and after in cms_revisions.
CREATE TABLE IF NOT EXISTS cms_publications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  summary TEXT NOT NULL,
  -- JSON array of { key, label }.
  items TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS cms_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  publication_id INTEGER NOT NULL REFERENCES cms_publications (id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  -- JSON; NULL when the item did not exist before / was deleted.
  before TEXT,
  after TEXT
);

CREATE INDEX IF NOT EXISTS cms_revisions_publication ON cms_revisions (publication_id);

-- Cookie consent decisions, anonymous: a random id kept in the visitor's
-- browser, the notice version and the choices. Proof of consent (GDPR 7(1)).
CREATE TABLE IF NOT EXISTS cms_consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id TEXT NOT NULL,
  version INTEGER NOT NULL,
  choices TEXT NOT NULL,
  path TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS cms_consents_id ON cms_consents (consent_id);

-- Counters and small facts the Worker reads:
--   content_version          +1 on every change visitors could see (publish, visible post)
--   cache_version            +1 on every change to what the Worker serves (also new rendered pages);
--                            Worker caches are keyed by it, so a bump revalidates them
--   rendered_version:<build> content_version the panel has rendered for that build
--   scheduled:<build>, heal:<build>   what the cron already asked a build for
CREATE TABLE IF NOT EXISTS cms_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO cms_meta (key, value) VALUES ('content_version', '0'), ('cache_version', '0');
