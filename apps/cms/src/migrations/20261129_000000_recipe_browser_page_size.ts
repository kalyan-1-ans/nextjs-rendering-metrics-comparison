import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import type { HomePage } from '@small-bites/cms-types'

type MigrationContext = Pick<MigrateUpArgs, 'payload' | 'req'>

function homepageData(page: HomePage, loadMoreLabel: string) {
  return {
    hero: page.hero,
    search: page.search,
    recommendations: page.recommendations,
    mealFilters: page.mealFilters,
    sorting: page.sorting,
    recipeListing: { ...page.recipeListing, loadMoreLabel },
  }
}

async function updateHomepage({ payload, req }: MigrationContext, loadMoreLabel: string) {
  const existing = await payload.db.findGlobal({ slug: 'home-page', select: { id: true }, req })
  if (!existing || !('id' in existing)) {
    return
  }

  const published = await payload.findGlobal({
    slug: 'home-page',
    draft: false,
    overrideAccess: true,
    req,
  })
  const latest = await payload.findGlobal({
    slug: 'home-page',
    draft: true,
    overrideAccess: true,
    req,
  })

  if (published._status === 'published') {
    await payload.updateGlobal({
      slug: 'home-page',
      data: { ...homepageData(published, loadMoreLabel), _status: 'published' },
      overrideAccess: true,
      overrideLock: true,
      req,
    })
  }
  if (latest._status === 'draft') {
    await payload.updateGlobal({
      slug: 'home-page',
      data: { ...homepageData(latest, loadMoreLabel), _status: 'draft' },
      draft: true,
      overrideAccess: true,
      overrideLock: true,
      req,
    })
  }
}

export async function up(args: MigrateUpArgs): Promise<void> {
  await updateHomepage(args, 'Show next 5 recipes')
}

export async function down(args: MigrateDownArgs): Promise<void> {
  await updateHomepage(args, 'Show next 10 recipes')
}
