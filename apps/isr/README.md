# Small Bites — on-demand ISR

The first consumer app renders the homepage recipe search, recommendations, and
filterable recipe list, plus the About and Contact pages from published Payload
content. The Contact form is UI-only. `/login` and `/signup` match the Card
component's Login and Signup stories, with required-field and email validation
and links between the forms. They submit to Server Actions backed by Auth.js
Credentials and the separate PostgreSQL application database.
All UI comes from `@small-bites/ui`; the app has no custom styles.
The root layout owns the document and global styles. The `(site)` route group
owns the shared `SiteLayout` header, main region, footer, and recipe state providers.
Its client link adapter keeps active navigation in sync with the current route.
The `(auth)` group renders login and signup without the site shell, using
`CenteredPageContent` for the form and centered timestamps. Both pages read their
headings, labels, placeholders, navigation copy, and metadata from the corresponding
`login-page` or `signup-page` CMS Global. Branding and timestamp labels come from
site settings. The timestamps show each page Global's creation/update dates and
the cached page's render time. Publishing the Global revalidates its auth route.
Both forms use React Hook Form and Zod, with field-level messages from their
CMS Global's `form` group. Validation runs on submit and focuses the first invalid
field. Login requires a valid email and a nonempty password. Signup additionally
requires a nonblank name and a password of at least eight characters. Email and
name are trimmed for validation, and email is normalized to lowercase; passwords
are preserved exactly as entered. Successful login and signup navigate to the homepage.

Homepage recipe search, browsing, and recommendations live in `src/app/_components`,
used by the homepage as non-routable page components. Recipe details live in
`src/app/(site)/recipes/[slug]/_components`; the shared client link adapter lives
in `src/components`. These app components
own CMS content, recipe formatting, and recipe-list controls, using shared layout,
typography, and form primitives for all styling. They are not part of the UI package or Storybook.
The app's `RecipeSearchContainer` queries the recipe API for title and summary matches and supplies
up to five previews to `@small-bites/ui/forms/recipe-search`, which owns the label and dropdown.
It owns its input independently of `RecipeBrowser`, whose meal filters and
sorting are held in the Jotai `recipeFilterAtom` and drive the paginated recipe API query.

## Client recipe state

TanStack React Query manages recipe data. The cached homepage fetches the first
five recipes for the default filters on the server, using a query client created
for that render. It dehydrates the infinite query into a `HydrationBoundary`
around `RecipeBrowser`, so the initial HTML includes the recipe list, count, and
pagination controls. `src/app/providers.tsx`
creates one stable query client and a request-scoped Jotai store using
`src/state/query-client.ts`.
Queries stay fresh for five minutes and retry up to three times after a failure. The provider
wraps page children inside the site layout; the layout and pages retain their
existing server rendering and ISR caching.

React Query Devtools is mounted inside the provider and starts closed. Open its
floating toggle in development to inspect queries and cached data. Devtools render
only in development.

`src/state/recipe` follows the resource structure from the React Query example:

- `api.ts` exposes `recipeApi.getRecipes()`, which calls the same-origin BFF
  `/api/recipes` using native `fetch`, forwards the query's abort signal, and throws
  on unsuccessful responses. It also exposes `recipeApi.getRecommendation(userId)`.
  CMS URLs and clients stay on the server.
- `types.ts` reuses the API's existing TypeScript contract and defines list parameters.
- `options.ts` shares `recipeKeys`, the page size, and infinite query options
  between the server prefetch and browser hook. The server uses `getRecipes()`
  directly; browser requests use the same-origin API.
- `queries.ts` exports `useRecipeSearchQuery(q)`, `useRecipesQuery()`,
  `useQuickestRecipesQuery()`, and
  `useRecipeRecommendationQuery()`, which reads the current user ID from Jotai.
  `index.ts` exposes the resource's public API.
  The search hook returns memoized `suggestions` with titles, recipe links, and
  meal/cooking-time metadata alongside the query result.
- `recipe-filter/atom.ts` defines the Jotai `recipeFilterAtom` for the selected meal
  type and sort order. The list query reads this state and fetches five recipes
  per page; the browser appends another page when the user selects “Show next 5 recipes.”

The key factory uses `['recipes']` as its root, with
`['recipes', 'search', params]` and `['recipes', 'list', params]` for each query.
Parameter objects contain effective defaults so equivalent requests share a key.
Search and list results occupy separate cache entries.

The search component trims input and uses TanStack Pacer's `useDebouncedValue`
to wait 300 ms after the last change. It passes only the debounced text to the
search query hook, which owns fetching, caching, and the two-character minimum.
Search queries page 1 with limit 5, all meal types, and newest sorting.
The dropdown uses the query's `isEnabled` state for visibility and `isFetching`
for loading. Existing results can remain during the debounce delay; the dropdown
closes once the debounced text falls below the minimum length.
Successful empty responses and request failures display their
respective CMS-managed messages. Cached current-term data can be reused while fresh.
The suggestion count reflects the displayed previews, capped at five.

The list hook reads meal type and sorting from Jotai, then uses React Query's
infinite query pagination, hydrated with page 1 and limit 5 for the default
filters. Filter changes and subsequent pages fetch through the recipe API. Each
filter and sort combination has a separate query cache entry. Hydrated data keeps
the five-minute freshness period, measured from the server fetch, and can
refresh in the background once stale. Server rendering treats the snapshot as
static so React Query does not read the current time while Next.js prerenders
Client Components. The recommendation query uses the current account or guest ID
in its cache key. Saving changed preferences invalidates it so the recommendation
is fetched again using the updated backend preferences.

Between personalized recommendations and the recipe list, `QuickestRecipes`
loads the five quickest published recipes through
`/api/recipes?mealType=all&sort=quickest&page=1&limit=5`. Its separate React Query
cache entry is independent of list filters and sorting. The heading reuses the
CMS's `sorting.quickestLabel`; link and loading/empty/error messages come from
`recipeListing`. The shared `RecipeCarousel` shows one card below 640px, two from
640px, and three from 1024px, with previous/next controls and swipe/keyboard
navigation. Recipe links use the CMS summaries and cooking times.
The browser starts the suspense query after hydration. A Suspense boundary covers
both the heading and cards, with `RecipeCarouselSkeleton` and an accessible loading
status as the fallback. A local error boundary displays the CMS error message if
the request fails after retries.

## Run locally

Use the repository's Node.js and pnpm versions. From the repository root:

```sh
pnpm install
cp -n apps/isr/.env.example apps/isr/.env.local
cp -n packages/db/.env.example packages/db/.env
# Configure matching DATABASE_URL values; see Application database below.
pnpm dev:cms
pnpm dev:isr
```

The CMS uses port 3000 and the site uses <http://localhost:3001>. `CMS_URL` is a
server-only origin and must be reachable during both build and regeneration.
The local environment files are ignored by Git.

The shared CMS client adds one second before each CMS request, including search
API calls and page generation/regeneration. Cached ISR visits and fresh React
Query cache hits incur no delay. The 15-second network timeout
starts after the artificial wait. See the [shared client documentation](../../packages/cms-data/README.md#simulate-cms-latency).

To observe production caching, use:

```sh
pnpm build:isr
pnpm start:isr
```

Development mode is intended for editing and does not demonstrate production ISR.
Use `pnpm typecheck:isr` for TypeScript checks. No testing tools are configured.

## Application database

[`@small-bites/db`](../../packages/db/README.md) owns the Prisma 7.10.1
visitor-account and preference schema, client, and migrations. The local `rendering_metrics_app`
database uses the existing CMS PostgreSQL server at `127.0.0.1:55432`, with its
own `small_bites_app` login. Provision that empty database and login before
applying migrations. `pnpm cms:db:start` starts the shared local server; it
does not create the application database on an existing Docker volume.

Set `DATABASE_URL` in `apps/isr/.env.local` using the application database's
credentials, as shown in `.env.example`. Set the same URL in `packages/db/.env`
for Prisma CLI commands, using `packages/db/.env.example` as the template.
The CLI loads that package-local file; supplied process environment variables take precedence.
Keep database credentials server-only and out of Git.

Run from the repository root:

```sh
pnpm db:generate
pnpm db:migrate
pnpm db:status
```

Generation writes the ignored TypeScript client to `packages/db/src/generated/prisma`.
The development and production build commands also generate it automatically.
Existing `isr:db:*` commands remain supported aliases for the shared commands.
The migration command applies committed migrations without resetting data or
requiring a shadow database. Use the same migration command as a controlled
release step against a separate production application database.

The initial migration creates `User` with a generated ID, name, unique email,
password hash, and creation/update timestamps. Prisma generates IDs and maintains
`updatedAt` when records are written through its client.
Signup normalizes emails and hashes passwords before saving. Credentials with JWT
sessions use this table without OAuth account or database-session tables.

The `seed_demo_users` data migration adds these accounts locally and in deployed
environments when `pnpm db:migrate` runs:

| Name         | Email                 | Password      |
| ------------ | --------------------- | ------------- |
| Alice Demo   | `alice@example.com`   | `password123` |
| Bob Demo     | `bob@example.com`     | `password123` |
| Charlie Demo | `charlie@example.com` | `password123` |

The migration stores independently salted scrypt hashes and skips an email that
already exists, preserving that account's name and password. It runs once per
database through Prisma migration history. There is no separate seed command or
startup seed. Include `pnpm db:migrate` in the deployment release step; client
generation and the Next.js build do not apply migrations.

The shared database client adds a one-second artificial delay before every query,
including account lookup/creation and preference reads/saves. Food preferences are
stored independently for accounts and guest UUIDs. The homepage loads and saves
the selected preferences with TanStack Query. Authenticated visitors use their
session account ID; guests use a UUID retained in local storage. Signing in does
not merge guest preferences into the account. Existing accounts and migration
history are preserved by the package move.

## Authentication

Auth.js `next-auth@5.0.0-beta.32` follows the reference app's Credentials/JWT
approach. Set a stable, private `AUTH_SECRET` in `.env.local` (generate one with
`openssl rand -hex 32`) and set `AUTH_URL=http://localhost:3001` locally.
In production, configure these through the deployment environment and use the
public HTTPS origin for `AUTH_URL`. Do not commit or rotate the secret on startup.
Apply the CMS `auth_result_messages` migration before serving the updated forms;
it fills missing error copy in existing Globals and versions without replacing edits.

`src/auth.ts` configures Credentials and exposes `auth`, `signIn`, and `signOut`.
It authenticates through `@small-bites/db`'s `userService.authenticate()`; signup
uses `userService.create()`. The shared service owns account queries and password
hashing/verification, while this app owns form validation and sessions.
`/api/auth/[...nextauth]` serves the Auth.js endpoints, including
`GET /api/auth/session` and the built-in signout flow at `/api/auth/signout`.
Cookies use the `small-bites-isr` prefix to avoid conflicts with other localhost
demo apps. Auth.js controls cookie security and JWT encryption; session user data
contains only ID, name, and email.

The forms and Server Actions share their Zod validation rules. Signup requires
name, a valid email, and at least eight password characters. It handles the
database's unique-email constraint, creates an account, then signs in. Login
uses a generic incorrect-credentials message for both unknown emails and wrong
passwords. Failures show CMS-owned messages, and submit buttons remain loading
through the request and navigation. If automatic signup sign-in fails after the
account is created, the message directs the visitor to log in.

`@small-bites/db` owns the server-only Prisma client and PostgreSQL adapter,
reusing the pool during development reloads. Passwords use asynchronous scrypt
with a random salt, a 64-byte key, and parameters N=131072, r=8, p=1; verification
uses a timing-safe comparison. Passwords and hashes never enter action results
or session data. Visitor credentials stay outside Payload.

Authentication runs in Server Actions and API routes. CMS-backed pages and
metadata keep their existing `'use cache'`/`cacheLife('max')` boundaries; no
session is read inside shared page caches. Public content routes remain public.
Read `auth()` at request time when adding authenticated features, and authorize
each protected server mutation.

The cached `SiteLayoutGroup` renders `SiteLayout` on the server and supplies the
client `SiteAccount` through the header's `account` slot. `Providers` supplies
`SessionProvider`. The initial public shell shows the login link, then the
session endpoint supplies each visitor's account state after hydration.
Authenticated visitors see their initial and an account menu named for them;
Sign out clears the session and returns to the homepage. Successful login/signup
broadcasts a session refresh before navigation so retained layouts and other tabs
update. Only the public CMS settings and page children enter the layout cache;
session data stays in the client provider.

## Content

The `(site)` layout reads `site-settings` through `getSiteSettings()` for the shared shell.
Pages also read settings for metadata and timestamp labels where needed.
The homepage reads `home-page` through `getHomeContent()` and
the first five recipes for the default filters through `getRecipes()` from
`@small-bites/cms-data`. The package's `createCMSClient()` creates the
official `@payloadcms/sdk` REST client, typed with the generated `Config` in
`@small-bites/cms-types/generated`. Drafts are excluded, and each request has a
15-second timeout. The shared client reads `process.env.CMS_URL` directly, and
the page imports `server-only`. Shared querying code also supports Pages Router
server-side data functions. The frontend uses HTTP only; it does not initialize
Payload or connect to its database.

- Branding and navigation come from `site-settings.branding` and `.navigation`.
- Hero content comes from `home-page.hero`, preserving authored line breaks.
- Footer copy comes from `site-settings.footer`.
- Recipe titles, summaries, meal types, dietary tags, cooking times, and publication dates come from published recipes.
- Page title and description are also derived from the CMS.

Published recipes render at `/recipes/{slug}` with their introduction,
recommendation, ingredients, steps, optional tip, and a personalized recipe
recommendation loaded by the shared client `RecipeRecommendation` component.
The client `RecipeIngredients` component offers 2, 4, and 6 servings, plus the
recipe's base servings when different, and defaults to that base amount. Changing
servings scales numeric ingredient quantities locally; ingredients without a
quantity keep their authored text. Labels come from the `recipe-page.servings`
CMS copy. Comments are not part of this page.
The ten newest published recipe routes are prerendered during the build; other
published recipe routes render on first request and then use the ISR cache.

Publish Site settings and each page Global before building. Required content is validated by Payload;
the app uses the typed SDK responses directly and lets request errors propagate.
The About page reads `site-settings` through `getSiteSettings()` and `about-page`
through `getAboutContent()` in parallel.
Its introduction, text sections, back-link label, metadata description, and timestamp
labels come from Payload. Creation/update dates come from the About Global; the
render time is captured inside the page cache boundary, so it changes when the
cached page regenerates. The existing timestamp component formats dates in
`Australia/Brisbane`.

The Contact page reads `site-settings` through `getSiteSettings()` and `contact-page`
through `getContactContent()` in parallel. It renders the CMS introduction, field labels/placeholders,
submit label, and privacy copy. Name and email appear side by side on larger
screens and stack on mobile. The message field uses the shared `TextArea` atom.
The Contact form itself lives in `src/app/(site)/contact/_components/contact-form.tsx`; it composes
the shared `Form`, `FormField`, layout, and control atoms. Field selection and
dummy submission behavior belong to the app; styling stays in the UI package.
Submitting a valid form awaits `src/app/(site)/contact/_lib/contact.action.ts` from
React Hook Form's async submit handler. The form and Server Action share the Zod schema
in `src/app/(site)/contact/_lib/contact.schema.ts`; the form supplies CMS validation messages.
The action validates untrusted input before waiting 500ms and returning
`{ success: true, data }` with trimmed values. Invalid input returns `{ success: false }`.
The frontend navigates
to `/contact/confirmation` only after receiving success. Data is received by the
app server and returned in the action result; nothing is saved or delivered.
React Hook Form and the Zod resolver validate on submit: name/message must contain non-whitespace text, and email
must be present and valid. `noValidate` disables browser validation popups so the
CMS-managed messages appear inline through `FormField`. Controls are marked
`aria-invalid` and linked to their error text. Server validation failures and request
failures display the CMS-managed form error message without navigating. Validation
runs only on submit, and invalid submissions focus the first invalid control.
The submit button uses the shared loading state while validating, awaiting the
Server Action, or navigating. Actual message delivery remains unimplemented.

`/contact/confirmation` previews the CMS-managed message-received screen and back
link. It is excluded from indexing and is displayed after the dummy submit.
Both Contact routes cache page output and metadata with `cacheLife('max')`.
Both display CMS creation/update dates and a render timestamp captured inside
the page cache boundary, using the shared `PageTimestamps` component.

## Recipe API

`GET /api/recipes` provides a public, same-origin API for recipe search and
paginated browsing. It calls `getRecipes()` from `@small-bites/cms-data` over
HTTP to Payload; the CMS origin remains server-only. Homepage search uses this
endpoint through the recipe resource. Browsing starts with the server-prefetched
first page, then uses this endpoint for filtering, sorting, and pagination.

| Query parameter | Supported values                                         | Default              |
| --------------- | -------------------------------------------------------- | -------------------- |
| `q`             | Case-insensitive partial match against title or summary  | No search constraint |
| `mealType`      | `all`, `breakfast`, `brunch`, `lunch`, `dinner`, `snack` | `all`                |
| `sort`          | `newest`, `oldest`, `quickest`, `title`                  | `newest`             |
| `page`          | Positive integer, starting at 1                          | `1`                  |
| `limit`         | Integer from 1–100                                       | `5`                  |

Search text is trimmed and matched literally; empty or whitespace-only text applies no search
constraint. Search and meal type combine before sorting and pagination. Newest
and oldest use publication date; quickest uses cooking minutes ascending; title
uses ascending database title order. Recipe ID ascending breaks ties for every
sort. Only published recipes are returned, and caller-supplied Payload query
options such as `where`, `draft`, or `select` are not forwarded.

For five search suggestions:

```sh
curl 'http://localhost:3001/api/recipes?q=pasta&limit=5'
```

For the second page of dinners, quickest first:

```sh
curl 'http://localhost:3001/api/recipes?mealType=dinner&sort=quickest&page=2&limit=5'
```

The JSON response uses Payload's pagination envelope:

- `docs`: recipe previews containing `id`, `title`, `slug`, `summary`,
  `recommendationSummary`, `mealType`, `dietaryTags`, `cookingMinutes`, and `publishedAt`.
- `totalDocs` and `totalPages`: counts across all matching recipes before pagination.
- `page` and `limit`: the requested page and page size.
- `hasNextPage`, `hasPrevPage`, `nextPage`, and `prevPage`: navigation metadata;
  unavailable adjacent pages are `null`.
- `pagingCounter`: Payload's one-based position of the first item on the page.

Use `docs` to render the current page, `totalDocs` for the matching-recipe count,
and `nextPage` when `hasNextPage` is true to fetch more. Keep `limit` fixed across
successive pages. No matches and pages beyond the final page return HTTP 200
with an empty `docs` array.

Invalid supported parameters return HTTP 400 with
`{ error, issues: [{ parameter, message }] }`. Server or CMS failures are logged
server-side and return HTTP 500 with `{ "error": "Unable to fetch recipes." }`.
All endpoint responses use `Cache-Control: no-store`; SDK requests retain their
existing `cache: 'no-store'` and 15-second timeout. This endpoint adds no
persistent cache and does not change page ISR or publication revalidation.

### Recipe recommendations

`GET /api/recipes/recommendation?userId={id}` returns `{ recipe }` with one
random published recipe matching the user's saved diet and free-from preferences.
Missing preferences or the default `any` selection returns a random published
recipe from the full catalog. If no published recipe matches, `recipe` is `null`.
Authenticated account IDs must match the current session; guest IDs must be UUIDs.

Responses use `Cache-Control: no-store`.

## Cache the rendered page

Cache Components and partial prefetching are enabled. A file-level `'use cache'`
directive in each completed page file caches its output and CMS-derived metadata.
Both exports use `cacheLife('max')`: background revalidation after 30 days and
expiration after one year, with a five-minute client router stale time. Payload
publishing invalidates the affected path earlier through `revalidatePath()`.
The `(site)` layout also uses `'use cache'` and `cacheLife('max')` for the shared
site shell, passing page children through to their own cache boundaries.

The shared CMS client and `getHomeContent()` have no cache directive. Payload
requests explicitly use `cache: 'no-store'`, so there is no separate persistent
fetch/Data Cache or `unstable_cache`. Each page/metadata cache fill reads fresh
CMS data. Next.js prerenders the complete page so its HTML and RSC output can be
served from the CDN; this uses the framework's caching and invalidation support.

The Next.js config also follows the reference app's security upgrade policy and
manual navigation insights, with Turbopack rooted at this workspace so shared
packages are available. Payload integration and its local media route settings
remain in the separate CMS app.

```text
Publish in Payload
  -> POST /api/revalidate with { path } on each configured consumer
  -> Next.js invalidates that route, or all routes when path is "all"
  -> Vercel or Netlify's Next.js integration invalidates the corresponding CDN content
  -> the next visit regenerates using fresh Payload reads
  -> the generated page is cached again
```

The endpoint accepts POST with a JSON body containing `path`, and requires no
authentication for this demo. An app-relative path invalidates that route;
`"all"` calls `revalidatePath('/', 'layout')` to invalidate all routes under the
root layout. Missing or invalid paths and malformed JSON return 400.

For example, invalidate the homepage:

```sh
curl -X POST http://localhost:3001/api/revalidate \
  -H 'Content-Type: application/json' \
  -d '{"path":"/"}'
```

Or invalidate every route after changing shared site content:

```sh
curl -X POST http://localhost:3001/api/revalidate \
  -H 'Content-Type: application/json' \
  -d '{"path":"all"}'
```

Its response reports `revalidated` and the requested `path`. An acknowledgment
means the requested scope was invalidated; it does not mean regeneration has finished.
If regeneration fails, Next.js retains the last successful cached page.

## Connect Payload publishing

Set this in the CMS environment and restart its process:

```dotenv
ISR_REVALIDATION_URLS=http://localhost:3001/api/revalidate
```

Publishing Home page sends `{ "path": "/" }`; About page sends
`{ "path": "/about" }`. Publishing Contact page sends separate notifications for
`/contact` and `/contact/confirmation`. Publishing Site settings sends
`{ "path": "all" }` because branding, navigation, and footer content are shared
across pages. All use the `revalidateContent(path)` hook factory. Draft-only
saves do not trigger delivery. Failures are logged without blocking publication; retry the
POST manually after restoring the consumer. The hook schedules delivery with Next.js `after()` after the HTTP response, so
Payload has committed the publish before cache invalidation. Standalone CLI or
Local API writes without a Next.js request lifecycle require a manual POST after
the operation completes, using the same path body; the CMS logs that instruction.

To update both deployments, provide both origins:

```dotenv
ISR_REVALIDATION_URLS=https://YOUR-VERCEL-SITE/api/revalidate,https://YOUR-NETLIFY-SITE.netlify.app/api/revalidate
```

Publishing a recipe invalidates `/` and `/recipes/{slug}` so the homepage list
and that recipe page stay current.
Seeding and migrations remain owned by the CMS; the app never connects directly
to PostgreSQL.

## Hosting

### Vercel

Deploy this app as a Next.js project with root directory `apps/isr` and workspace
packages available. Configure `CMS_URL` to a CMS origin reachable by the build and
runtime. Vercel integrates Next.js route invalidation with its managed ISR/CDN
cache; no custom CDN cache headers or purge token are needed.

### Netlify

Connect this repository and select `apps/isr` as the site's package directory.
Keep the base directory at the repository root so pnpm installs the workspace
dependencies and Netlify reads the root `.nvmrc` and package-manager version.
Netlify reads [netlify.toml](netlify.toml) from the package directory; it sets:

- Build command: `pnpm build:isr`, run from the repository root.
- Publish directory: `apps/isr/.next`, relative to that root.

Set `CMS_URL` in Netlify's environment for both builds and functions, pointing
to the independently deployed CMS. Netlify automatically uses its current
Next.js/OpenNext adapter; keep that managed integration enabled. The adapter
provisions the runtime and coordinates path-based and tag-based revalidation
with the CDN. There is no separate purge helper, purge token, or `next start`
command for this deployment, and the app does not call Netlify's whole-site
purge API.

Configure `ISR_REVALIDATION_URLS` in the CMS with this site's
`https://YOUR-SITE.netlify.app/api/revalidate` endpoint. Publishing Home page
invalidates only `/`; publishing About page invalidates `/about`; publishing
Contact page invalidates `/contact` and `/contact/confirmation`; publishing
Site settings sends `"all"` and invalidates
all routes under the root layout. Other cached routes remain intact for a
single-path request.

Confirm deployed behavior with Netlify's `Cache-Status` header or Vercel's
`x-vercel-cache`: warm a route, publish through Payload, and revisit it. Local
`next start` checks only verify the Next.js cache, not either provider's CDN.
The current homepage is fully cached; partial prefetching is enabled, but no
uncached streaming section is implemented yet.

References: [Next.js Cache Components](https://nextjs.org/docs/app/api-reference/directives/use-cache),
[Vercel ISR](https://vercel.com/docs/incremental-static-regeneration),
[Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/),
and [Netlify monorepos](https://docs.netlify.com/build/configure-builds/monorepos/).
