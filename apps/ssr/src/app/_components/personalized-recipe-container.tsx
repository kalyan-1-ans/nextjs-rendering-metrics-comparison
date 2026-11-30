import type { HomePage } from '@small-bites/cms-types'
import { SelectionFormSkeleton } from '@small-bites/ui/feedback/selection-form-skeleton'
import { RecipeTeaserSkeleton } from '@small-bites/ui/feedback/recipe-teaser-skeleton'
import { ContentContainer } from '@small-bites/ui/layout/content-container'
import { Stack } from '@small-bites/ui/layout/stack'
import { getPreferences, getPreferenceOwner } from '@/lib/preference-owner'
import { RecipePersonalizedForm } from './recipe-personalized-form'
import { RecipeRecommendation } from './recipe-recommendation'

export function PreferencesLoading({ heading }: { heading: string }) {
  return (
    <ContentContainer width="wide">
      <Stack
        as="section"
        aria-busy="true"
        aria-label={heading}
        surface="outlined"
        padding="panel"
        gap="lg"
      >
        <SelectionFormSkeleton
          groups={[
            { optionCount: 5, optionStyle: 'pill' },
            { optionCount: 2, optionStyle: 'rectangle' },
          ]}
        />
        <RecipeTeaserSkeleton />
      </Stack>
    </ContentContainer>
  )
}

export async function PersonalizedRecipeContainer({ copy }: { copy: HomePage['recommendations'] }) {
  const [preferences, owner] = await Promise.all([getPreferences(), getPreferenceOwner()])

  return (
    <ContentContainer width="wide">
      <Stack as="section" aria-label={copy.heading} surface="outlined" padding="panel" gap="lg">
        <RecipePersonalizedForm
          key={owner.kind === 'user' ? owner.userId : owner.guestId}
          copy={copy}
          preferences={preferences}
        >
          <RecipeRecommendation copy={copy} />
        </RecipePersonalizedForm>
      </Stack>
    </ContentContainer>
  )
}
