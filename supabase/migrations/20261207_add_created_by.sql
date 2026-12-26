-- Add creator attribution for CMS blog posts
alter table public.cms_blog_posts
  add column if not exists created_by text not null default '';
