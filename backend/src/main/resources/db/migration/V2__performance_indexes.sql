create index if not exists idx_comments_article_created on comments (article_id, created_at desc);
create index if not exists idx_articles_category_published on articles (category_id, published_at desc);
create index if not exists idx_articles_state_published on articles (state_code, published_at desc);
create index if not exists idx_articles_breaking on articles (published_at desc) where breaking = true and status = 'PUBLISHED';