# Shared CMS data

`@small-bites/cms-data` provides the typed Payload REST client and shared Small
Bites content queries. Apps consume the TypeScript source directly; there is no
separate package build. Generated types remain in `@small-bites/cms-types`.

## Usage

```ts
import { getHomeContent, getSiteSettings } from '@small-bites/cms-data'

const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()])
```

- `createCMSClient()` reads and validates `process.env.CMS_URL` and creates the
  official Payload SDK client, typed with the generated `Config`. Requests use
  `cache: 'no-store'` and receive a fresh 15-second timeout each time.
- `getSiteSettings()` returns the published `site-settings` Global.
- `getHomeContent()`, `getAboutContent()`, `getContactContent()`,
  `getLoginContent()`, and `getSignupContent()` return their
  published page Global directly, without site settings.
- `getRecipeContent(slug)` returns the recipe-page copy and matching recipe,
  without site settings or a recommendation.
- All content queries use uncached requests with relationship depth set to zero.
  Consumers fetch site settings alongside page content in parallel when needed.
- `CMSClient` exports the shared client type for additional content queries.

## Simulate CMS latency

`CMS_REQUEST_DELAY_MS = 1000` in `src/client.ts` adds a one-second delay before
every CMS HTTP request through `createCMSClient()`. It applies to all apps using
the shared client, including direct server-side queries and BFF requests. The CMS
admin interface is unaffected. No environment setting is needed.

The delay uses an asynchronous timer and runs independently for each request.
Parallel requests wait together; sequential requests each add the one-second
delay. The existing 15-second network timeout starts after the artificial wait,
and CMS requests retain `cache: 'no-store'`. ISR generation/regeneration waits
for its CMS reads; cached pages and fresh browser query-cache hits make no CMS
request and incur no artificial delay.

## Paginated recipe queries

`getRecipes(options?: RecipeQueryOptions)` returns published recipes in the
Payload pagination envelope, typed as `RecipeQueryResult`. `RecipeSort` exposes
the supported sort values.

```ts
import { getRecipes } from '@small-bites/cms-data'

const suggestions = await getRecipes({ q: 'pasta', limit: 5 })
const dinnerPage = await getRecipes({ mealType: 'dinner', sort: 'quickest', page: 2, limit: 5 })
```

| Option     | Supported values                                                 | Default              |
| ---------- | ---------------------------------------------------------------- | -------------------- |
| `q`        | Trimmed, case-insensitive partial match against title or summary | No search constraint |
| `mealType` | `all`, `breakfast`, `brunch`, `lunch`, `dinner`, `snack`         | `all`                |
| `sort`     | `newest`, `oldest`, `quickest`, `title`                          | `newest`             |
| `page`     | Positive integer, starting at 1                                  | `1`                  |
| `limit`    | Positive integer; the ISR HTTP endpoint accepts 1–100            | `5`                  |

Search text is matched literally. Search and meal filters combine before sorting and pagination. Empty or
whitespace-only search applies no search constraint. Sorts use publication date
descending/ascending, cooking time ascending, or title ascending, respectively,
with recipe ID ascending as a tie-breaker. Title ordering follows the CMS database
collation.

The response contains `docs: HomeRecipe[]` and Payload's `totalDocs`, `totalPages`,
`page`, `limit`, `hasNextPage`, `hasPrevPage`, `nextPage`, `prevPage`, and
`pagingCounter` metadata. Counts cover the complete filtered result. `docs`
contains only `id`, `title`, `slug`, `summary`, `recommendationSummary`,
`mealType`, `dietaryTags`, `cookingMinutes`, and `publishedAt`. No matches or a
page past the final page returns an empty `docs` array. Keep `limit` fixed when
requesting successive pages.

The helper uses the existing uncached SDK client and relationship depth zero.
It accepts typed server-side options; HTTP consumers validate untrusted query
parameters at their app boundary. The ISR app exposes it through
[`GET /api/recipes`](../../apps/isr/README.md#recipe-api).

`getRecipeRecommendation(preferences)` returns one random published recipe
matching the requested diet style and every selected free-from tag, or `null`
when none match. It builds an AND query in Payload so the CMS returns only
eligible recipe previews; it does not load the homepage recipe list.

## Router integration

Shared code is Node.js TypeScript with no Next.js imports, `server-only` marker,
or caching directives. Configure `CMS_URL` in each consuming app's environment;
Next.js loads that app's `.env` files. The shared client reads the variable when
called, rather than at module initialization. Each app owns server boundaries,
page caching, and publish revalidation. No request goes directly to the CMS database.

The App Router consumer in `apps/isr/src/app/(site)/page.tsx` imports `server-only` and
calls the shared query directly. The page keeps `'use cache'` and
`cacheLife('max')` around rendered output and metadata, rather than caching the
shared query.

Pages Router consumers can use the same package in `getStaticProps()` or
`getServerSideProps()`:

```ts
import { getHomeContent, getSiteSettings } from '@small-bites/cms-data'

export async function getStaticProps() {
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()])
  return { props: { settings, home } }
}
```

Add `@small-bites/cms-data` to the consuming app's workspace dependencies.
Keep imports and calls within the app's server-side data flow.

Run `pnpm typecheck:cms-data` from the repository root to check this package.
