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

The admin login uses Supabase Auth. Only users with the trusted boolean claim `app_metadata.is_admin: true` can access the dashboard or perform CMS writes. Anonymous visitors can read public services and gallery content. No service-role key is used by the application. The previous browser-localStorage CMS implementation has been removed from the production code path.

### Provisioning an administrator

The application never authorizes from user-editable `user_metadata`. Before applying `supabase/migrations/002_admin_authorization.sql`:

```json
{ "is_admin": true }
```

1. Open the correct project in the trusted Supabase Dashboard and go to **Authentication → Users**.
2. Select the existing legitimate administrator and edit that user's **app metadata**, preserving any existing app-metadata fields while adding the boolean claim above.
3. Confirm the saved claim is in `app_metadata`, not `user_metadata`.
4. Ask the administrator to sign out and sign back in so the refreshed access token includes the claim.

Do not assign this claim through a browser-facing application endpoint or expose a service-role key. An existing admin without this claim will be denied dashboard access after the new authorization is active.

Apply migrations in order (`001_cms.sql`, then `002_admin_authorization.sql`) only after reviewing the deployed policies. The second migration replaces the two known broad policies created by the first migration and adds restrictive administrator-claim guards for service, gallery, and `mg-entertainment-media` writes; it does not drop other named policies. Confirm that Supabase Storage RLS is enabled and review existing storage policies before applying it. Until the administrator claim is provisioned and the migration is applied, the application and database authorization rules will not be in sync.

To enable the independent Homepage Hero Carousel CMS, apply `supabase/migrations/008_homepage_hero_carousel.sql` after the existing CMS and authorization migrations. It creates the dedicated slide table and RLS policies and allows administrator-managed `homepage-hero/` objects in the existing media bucket. Review the deployed Storage policies before applying it; no bucket access mode or MIME-type settings need to change.

Apply `supabase/migrations/010_allow_blog_storage_folder.sql` after migration 009 to allow administrators to upload Blog cover and editor images to `blog/`. It only extends the existing administrator-only Storage path allowlist and does not change public access or authentication.
