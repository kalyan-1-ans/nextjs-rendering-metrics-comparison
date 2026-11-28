import type { ComponentProps } from 'react'
import type {
  RecipeExperienceCopy,
  RecipeExperienceRecipe,
} from '../src/content/recipe-experience.types'
import type { RecipeDetail, RecipeDetailData } from '../src/content/recipe-detail'

export const recipeExperienceCopy = {
  search: { label: 'Find something good to eat', placeholder: 'Search recipes' },
  recommendations: {
    heading: 'What sounds good?',
    description: 'Choose your preferences for a simple recommendation.',
    preferenceLabel: 'Diet style',
    freeFromLabel: 'Also free from',
    everythingLabel: 'Everything',
    vegetarianLabel: 'Vegetarian',
    nonVegetarianLabel: 'Non-vegetarian',
    veganLabel: 'Vegan',
    pescatarianLabel: 'Pescatarian',
    dairyFreeLabel: 'Dairy-free',
    glutenFreeLabel: 'Gluten-free',
    resultHeading: 'Something you might like',
    readRecipeLabel: 'Read recipe →',
    emptyMessage: 'No recipes match your preferences yet.',
  },
  mealFilters: {
    label: 'Meal',
    allLabel: 'All',
    breakfastLabel: 'Breakfast',
    brunchLabel: 'Brunch',
    lunchLabel: 'Lunch',
    dinnerLabel: 'Dinner',
    snackLabel: 'Snack',
  },
  sorting: {
    label: 'Sort by',
    newestLabel: 'Newest first',
    oldestLabel: 'Oldest first',
    quickestLabel: 'Quickest first',
    titleLabel: 'Title A–Z',
  },
  recipeListing: {
    heading: 'All recipes',
    countSingularTemplate: '{count} recipe',
    countPluralTemplate: '{count} recipes',
    readRecipeLabel: 'Read recipe →',
    emptyMessage: 'No recipes found. Try another search or meal.',
  },
} satisfies RecipeExperienceCopy

export const recipes = [
  {
    id: 1,
    title: 'Weeknight tomato pasta',
    slug: 'tomato-pasta',
    summary: 'A reliable bowl of pasta with a quick tomato sauce.',
    recommendationSummary: 'A comforting dinner using cupboard staples.',
    mealType: 'dinner',
    dietaryTags: ['vegetarian', 'vegan', 'dairy-free'],
    cookingMinutes: 25,
    publishedAt: '2026-11-24T09:00:00Z',
  },
  {
    id: 2,
    title: 'Lemon salmon rice bowl',
    slug: 'salmon-rice-bowl',
    summary: 'Fresh herbs, warm rice, and salmon with a squeeze of lemon.',
    mealType: 'lunch',
    dietaryTags: ['pescatarian', 'dairy-free', 'gluten-free'],
    cookingMinutes: 30,
    publishedAt: '2026-11-23T09:00:00Z',
  },
  {
    id: 3,
    title: 'Berry overnight oats',
    slug: 'berry-oats',
    summary: 'Make-ahead oats with berries and oat milk.',
    mealType: 'breakfast',
    dietaryTags: ['vegetarian', 'vegan', 'dairy-free'],
    cookingMinutes: 5,
    publishedAt: '2026-11-22T09:00:00Z',
  },
  {
    id: 4,
    title: 'Herby scrambled eggs',
    slug: 'herby-eggs',
    summary: 'Soft eggs with fresh herbs for a slow morning.',
    mealType: 'brunch',
    dietaryTags: ['vegetarian', 'gluten-free'],
    cookingMinutes: 10,
    publishedAt: '2026-11-21T09:00:00Z',
  },
  {
    id: 5,
    title: 'Chicken lettuce cups',
    slug: 'chicken-lettuce-cups',
    summary: 'Crunchy lettuce with a warm, savoury chicken filling.',
    mealType: 'snack',
    dietaryTags: ['non-vegetarian', 'dairy-free', 'gluten-free'],
    cookingMinutes: 15,
    publishedAt: '2026-11-20T09:00:00Z',
  },
] satisfies RecipeExperienceRecipe[]

export const detailRecipe = {
  id: 1,
  title: 'Weeknight tomato pasta',
  slug: 'tomato-pasta',
  summary: 'A reliable bowl of pasta with a quick tomato sauce.',
  introduction: 'Simple ingredients, a quick sauce, and dinner on the table in 25 minutes.',
  mealType: 'dinner',
  cookingMinutes: 25,
  ingredients: [
    { name: 'pasta', quantity: 200, unit: 'g' },
    { name: 'chopped tomatoes', quantity: 400, unit: 'g' },
    { name: 'olive oil', quantity: 1.5, unit: 'tbsp' },
    { name: 'fresh basil', note: 'to serve' },
  ],
  whyRecommended: 'An easy dinner that uses the things you already have in the cupboard.',
  instructions: [
    { instruction: 'Cook the pasta in salted water until al dente.' },
    { instruction: 'Warm the olive oil, add the tomatoes, and simmer for 15 minutes.' },
    { instruction: 'Toss the pasta with the sauce and finish with basil.' },
  ],
  tip: 'Save a little pasta water to loosen the sauce.',
  createdAt: '2026-11-20T09:00:00Z',
  updatedAt: '2026-11-24T09:00:00Z',
} satisfies RecipeDetailData

export const recipeDetailCopy = {
  navigation: { backLabel: '← Back to all recipes' },
  metadata: {
    breakfastLabel: 'Breakfast',
    brunchLabel: 'Brunch',
    lunchLabel: 'Lunch',
    dinnerLabel: 'Dinner',
    snackLabel: 'Snack',
    cookingTimeTemplate: '{minutes} min',
  },
  sections: {
    whyRecommendedHeading: 'Why make this?',
    ingredientsHeading: 'Ingredients',
    instructionsHeading: 'How to make it',
    tipHeading: 'A little tip',
  },
  recommendations: {
    heading: 'Try this next',
    readRecipeLabel: 'Read recipe →',
    emptyMessage: 'More recipes coming soon.',
  },
} satisfies ComponentProps<typeof RecipeDetail>['copy']
