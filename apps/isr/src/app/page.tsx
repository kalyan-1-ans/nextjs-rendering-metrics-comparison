'use cache'

import 'server-only'
import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import { getHomeContent, getHomeRecipes, getSiteSettings } from '@small-bites/cms-data'
import { HeroBanner } from '@small-bites/ui/content/hero-banner'
import { RecipeExperience } from '@/components/recipe-experience'

export async function generateMetadata(): Promise<Metadata> {
  cacheLife('max')
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()])
  return {
    title: `${home.hero.heading} | ${settings.branding.siteName}`,
    description: home.hero.description.replace(/\s+/g, ' ').trim(),
  }
}

export default async function Home() {
  cacheLife('max')
  const [home, recipes] = await Promise.all([getHomeContent(), getHomeRecipes()])
  return (
    <>
      <HeroBanner {...home.hero} />
      <RecipeExperience home={home} recipes={recipes} />
    </>
  )
}
