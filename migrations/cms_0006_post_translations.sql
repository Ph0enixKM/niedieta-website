-- Posts in the other languages of a multilingual site (`locales` in defineSite).
-- The post itself (cms_posts) is in the default language; cover, author and
-- categories are shared. Each language has its own address, text, SEO and
-- publication, so a post may come out in one language before another.
CREATE TABLE IF NOT EXISTS cms_post_translations (
  post_id INTEGER NOT NULL REFERENCES cms_posts (id) ON DELETE CASCADE,
  locale TEXT NOT NULL,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'publish')),
  excerpt TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  seo_keywords TEXT NOT NULL DEFAULT '[]',
  focus_keyword TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '{"version":1,"rows":[]}',
  published_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (post_id, locale)
);
CREATE UNIQUE INDEX IF NOT EXISTS cms_post_translations_slug ON cms_post_translations (locale, slug);
CREATE INDEX IF NOT EXISTS cms_post_translations_visible ON cms_post_translations (locale, status, published_at DESC);
