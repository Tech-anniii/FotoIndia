# Photography CMS — Sprint 1 Starter

A Next.js foundation for a photography business website with database-driven service pages and a future custom admin CMS.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Sprint 1 scope

- Next.js App Router foundation
- TypeScript
- Tailwind CSS
- Responsive public layout
- Dynamic service route: `/{slug}`
- Metadata generated per service
- Seed service data
- Reusable service card
- Placeholder gallery/package/lead sections

## Next

Sprint 2 will replace placeholders with the client's real branding, photography, service catalog and detailed page design.

## Supabase CMS Migration

The production CMS now reads and writes services and gallery items through Supabase. Apply `supabase/migrations/001_cms.sql` in the Supabase SQL editor before adding CMS content. The migration creates the `services` and `gallery` tables, the service relationship with cascade deletion, timestamps, indexes, and RLS policies.

Set these public environment variables locally:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

The admin login uses Supabase Auth. Authenticated users can manage CMS records; anonymous visitors can read public services and gallery content but cannot write. No service-role key is used by the application. The previous browser-localStorage CMS implementation has been removed from the production code path.
