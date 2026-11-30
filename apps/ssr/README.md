# SSR app

Small Bites using the same public-content cache and on-demand revalidation
as `apps/isr`, with Next.js 16 App Router and streamed Server Components. The pages, CMS content, design-system components,
and user interactions match `apps/isr`; the header identifies this version as
`SSR - App Router`. No React Query or client data-cache provider is used.

## Setup

From the repository root:

```sh
cp -n apps/ssr/.env.example apps/ssr/.env.local
# Configure CMS_URL, DATABASE_URL, and AUTH_SECRET in apps/ssr/.env.local.
# Use the same application database as ISR and AUTH_URL=http://localhost:3003.
pnpm db:generate
pnpm db:migrate
pnpm dev:ssr
```

Open <http://localhost:3003>. The CMS must be running and reachable at `CMS_URL`.
See [database setup](../../packages/db/README.md#setup) for the separate
application database and seeded demo accounts. Login starts with
`alice@example.com` / `password123`, matching the ISR demo. SSR uses separate
authentication and guest cookies so the apps can run together on localhost.

```sh
pnpm typecheck:ssr
pnpm build:ssr
pnpm start:ssr
```

Development and production builds generate the shared Prisma client first.
The CMS must be reachable during builds, cache regeneration, and streamed reads.

## Pages and interactions

- `/`: hero, search suggestions, saved diet/free-from preferences, a matching
  random recommendation, quickest-recipes carousel, and the paginated catalog.
- `/recipes/[slug]`: complete recipe, adjustable ingredient servings, and a
  personalized recommendation; unpublished or missing recipes show not found.
- `/about`, `/contact`, and `/contact/confirmation`: the same content and dummy
  contact submission as ISR. Contact messages are not stored or delivered.
- `/login` and `/signup`: the same validation, credentials authentication,
  account creation, and return to the homepage as ISR.

Search waits 300 ms and requires two characters. The server supplies up to five
suggestions. Meal filters, sorting, search, and cumulative five-recipe pagination
are stored in URL parameters (`mealType`, `sort`, `q`, and `page`). Controls
request a new server render without scrolling or reloading the document. Search
suggestions do not filter the separate catalog. Changing meal or sort resets the
catalog to its first page. Page input is clamped to the current number of available pages.

Preference controls update optimistically and save through a Server Action.
The server derives the owner from the signed-in session or an HTTP-only guest
cookie, reads the current selection, applies the change, and refreshes the
server-rendered recommendation. Proxy creates the guest cookie before rendering,
so first-time guests receive server-rendered preferences too. Guest selections
survive reloads; authenticated selections use the shared account database.

## Rendering and streaming

Cache Components and partial prefetching are enabled, matching ISR. Public CMS
content, metadata, the initial five catalog recipes, and the shared site shell
use page/layout-file `'use cache'` boundaries and `cacheLife('max')`: background
revalidation after 30 days, expiration after one year, and a five-minute client
stale time. The cached output contributes to the prerendered page shell. The
rendered timestamp changes when that public content is regenerated.

Simple content and authentication pages cache their complete public output.
Home and recipe pages cache public page content in their page files, keeping
the request-specific children outside those cache scopes. The site layout
passes the account and page children through its cached shell as opaque slots.
Sessions, guest preferences, and personalized recommendations are never stored
in the shared page cache.

CMS requests retain `cache: 'no-store'` in `@small-bites/cms-data`; there is no
separate persistent cache in CMS clients or data-fetching helpers. Search,
filtered/additional catalog pages, and quickest recipes stream from uncached
server reads, matching the fresh reads behind ISR's interactive sections.

The root layout and route groups have no whole-page loading fallback, so the
cached header, hero, page content, and footer remain visible in the initial
prerendered HTML. Independent homepage boundaries stream preferences,
recommendations, quickest recipes, and the URL-dependent catalog as they become
ready. Recipe detail URLs have a local fallback while their route parameters
resolve. A slow section does not block its siblings. Existing CMS and database
artificial delays remain unchanged for comparison.

Page content is server-rendered, including the initial HTML for interactive
controls. Small Client Components hydrate navigation, forms, filters, search,
carousel controls, optimistic preference state, and serving adjustments.
Subsequent navigations request server-rendered React payloads. Next.js may reuse
shared layouts and browser history entries during navigation; SSR does not mean
the browser has no state or navigation cache.

## Publishing and revalidation

`POST /api/revalidate` has the same contract as ISR. Send `{ "path": "/about" }`
to invalidate one route or `{ "path": "all" }` to invalidate the root layout and
all routes. Invalid JSON or paths return 400; success returns
`{ "revalidated": true, "path": "..." }` with `Cache-Control: no-store`.
There is no authentication on this demo endpoint, matching ISR.

Configure the CMS's comma-separated targets to notify both apps:

```dotenv
ISR_REVALIDATION_URLS=http://localhost:3001/api/revalidate,http://localhost:3003/api/revalidate
```

Publishing invalidates the same paths in both apps: page globals invalidate
their routes, Contact also invalidates its confirmation page, recipes invalidate
`/` and their detail path, and shared Site settings sends `"all"`. Draft-only
saves do not notify consumers. Use each deployment's endpoint in production.
Vercel and Netlify integrate path invalidation with their Next.js caches; no
whole-site CDN purge is added for an individual page update.

```sh
curl -X POST http://localhost:3003/api/revalidate \
  -H 'Content-Type: application/json' \
  -d '{"path":"/about"}'
```

Invalidation marks content for regeneration on a subsequent visit; its response
does not mean regeneration has finished. Publishing does not push updates to an
already open browser tab. Preference saves use `refresh()` to update streamed
personal content without invalidating the shared public-content cache.
