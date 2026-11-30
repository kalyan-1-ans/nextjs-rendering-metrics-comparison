# Shared application database

`@small-bites/db` owns the Prisma 7.10.1 schema, migrations, PostgreSQL adapter,
and application database client for Small Bites consumers. It stores visitor
accounts and food preferences. Payload keeps its own database and schema.

## Setup

Use the repository's Node.js and pnpm versions. The local application database
is `rendering_metrics_app`, accessed as `small_bites_app` on the existing
PostgreSQL server at `127.0.0.1:55432`. `pnpm cms:db:start` starts that server;
the application database and login must already be provisioned before migrating.
Do not reset an existing database when moving to this package.

From the repository root:

```sh
cp -n packages/db/.env.example packages/db/.env
# Set DATABASE_URL in packages/db/.env to the existing application connection URL.
pnpm db:generate
pnpm db:migrate
pnpm db:status
pnpm typecheck:db
```

Prisma CLI loads `packages/db/.env`, with supplied process environment variables
taking precedence. Each consuming app supplies the same `DATABASE_URL` through
its own environment; the runtime client does not load package-local files.
Keep credentials private and URL-encode special characters in passwords.

Generation writes ignored TypeScript source to `src/generated/prisma`. Generate
before checking types or building consumers. ISR's development/build commands
already do this. Other apps should add `@small-bites/db` as a workspace dependency
and arrange generation before their builds when they adopt the package.

`pnpm db:migrate` applies committed migrations with `prisma migrate deploy`.
It does not reset data or require a shadow database. Run it as a controlled
release step before starting an updated app; builds only generate the client.
The original user-table and demo-account migrations retain their names and SQL,
so previously applied migrations are not replayed. Existing `isr:db:*` root
commands and ISR's `db:*` scripts forward to this package.

## Server API

The package root is server-only:

```ts
import { db, Prisma, preferenceService, userService } from '@small-bites/db'
import type { PreferenceOwner, Preferences } from '@small-bites/db/types'
```

`db` is the shared Prisma client with a PostgreSQL connection pool reused across
development reloads. A query extension waits asynchronously for **1,000 ms before
every Prisma query**, including model operations and raw queries, in development
and production. This applies to preference reads/saves and account lookup/creation,
so login and signup also incur the delay. Database/network time is additional;
the five-second connection timeout remains separate. The base client is cached
before extension so development reloads do not stack delays.

`Prisma` provides generated helpers and error classes used by authentication.
Password hashing has no artificial delay.

`@small-bites/db/types` exports only types and is safe to import into browser
code. It does not import Prisma, environment variables, or the runtime client.

### Users

`userService.authenticate({ email, password })` looks up the account and verifies
its password. It returns `{ id, name, email }` on success or `null` for incorrect
credentials. `userService.create({ name, email, password })` hashes the password,
creates the account, and returns `{ id }`. Unique-email errors propagate for the
consumer to handle. Neither method returns passwords or password hashes.

Password hashing and verification are internal helpers using asynchronous scrypt
with the existing salted-hash format and timing-safe comparison. Existing account
hashes remain compatible. The shared client's one-second delay applies to each
database query; these methods add no separate wait.

`UserCredentials` and `CreateUserInput` are available from `@small-bites/db/types`.
Consumers own input validation and email/name normalization before calling the
service. The package does not depend on app-specific form schemas, Auth.js, or CMS
copy. ISR still owns sessions, sign-in, form validation, and action error messages.

### Preferences

```ts
type PreferenceOwner =
  | { kind: 'user'; userId: string }
  | { kind: 'guest'; guestId: string }

type Preferences = {
  dietStyle: 'any' | 'vegetarian' | 'non-vegetarian' | 'vegan' | 'pescatarian'
  freeFrom: ('dairy-free' | 'gluten-free')[]
}

preferenceService.get(owner: PreferenceOwner): Promise<Preferences | null>
preferenceService.save(owner: PreferenceOwner, preferences: Preferences): Promise<Preferences>
```

Both methods use the shared client's one-second delay; they add no separate wait.
They do not cache results or retry failed operations; database errors propagate
to the caller.

Reads return `null` for an owner without saved preferences and do not create a
record. Consumers can display `any` and an empty free-from selection in that case.
Saves atomically upsert the complete selection, replacing the previous diet style
and free-from list. Existing accounts gain no preference record until a save.

The `UserPreference` table has one unique nullable account ID and one unique
nullable guest UUID. A SQL check constraint requires exactly one owner. Account
IDs reference `User`; deleting an account cascades to its preferences. Database
enums restrict diet styles and free-from values, mapped to the strings above by
the package. Timestamps are maintained through Prisma.

### Recipe saves

`recipeSaveService.save(owner, recipeId)` records a recipe save once per account
or guest UUID; `remove(owner, recipeId)` removes it, and `mostSaved(recipeIds, limit)`
returns published recipe IDs ordered by save count. `RecipeSave` stores Payload's numeric recipe ID
without a cross-database foreign key. Account saves cascade when an account is
deleted; guest saves are keyed by UUID. The `20261130020000_create_recipe_saves`
migration must be applied with the package's normal `db:migrate` release step.

These methods accept trusted, typed server inputs. Future HTTP handlers/actions
must validate untrusted preference input and derive an account's ID from the
authenticated session rather than accepting a browser-supplied account ID.

For future guest integration, generate a UUID with `crypto.randomUUID()` and
retain it in `localStorage`. Treat the guest UUID as the identifier that grants
access to those anonymous preferences, not as account authentication. Guest and
account preferences remain separate: login does not copy or merge either record.
Each app origin has independent local storage, so anonymous preferences do not
automatically follow users between ports or domains. Apps using the same database
and authenticated account ID share that account's preferences.

The ISR app provides browser guest identity, autosave, HTTP endpoints, and
preference UI integration through TanStack Query. Other app integrations remain
deferred; no changes to the SSR or Pages Router scaffolds are required yet.
