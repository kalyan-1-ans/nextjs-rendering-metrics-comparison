import { RecipeBrowser } from './recipe-browser'
import { RecipeRecommendations } from './recipe-recommendations'
import { RecipeSearch } from './recipe-search'
import { Stack } from '@small-bites/ui/layout/stack'
import type { getHomeContent, HomeRecipe } from '@small-bites/cms-data'

type RecipeExperienceProps = {
  home: Awaited<ReturnType<typeof getHomeContent>>
  recipes: HomeRecipe[]
}

export function RecipeExperience({ home, recipes }: RecipeExperienceProps) {
  return (
    <Stack gap="xl">
      <RecipeSearch copy={home.search} recipes={recipes} />
      <RecipeRecommendations copy={home.recommendations} recipes={recipes} />
      <RecipeBrowser home={home} recipes={recipes} />
    </Stack>
  )
}
