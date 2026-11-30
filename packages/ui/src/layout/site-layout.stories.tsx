import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { SiteLayout } from './site-layout'
import { PageContent } from './page-content'
import { HeroBanner } from '../content/hero-banner'
import { ContentSection } from '../content/content-section'
import { RecipeSearch } from '../forms/recipe-search'
import { TextLink } from '../navigation/text-link'
import {
  recipeSuggestions,
  searchRecipeSuggestions,
} from '../../.storybook/fixtures/recipe-suggestions'

const hero = (
  <HeroBanner
    eyebrow="GOOD FOOD. NO FUSS."
    heading="A few good things to eat."
    description={
      'Simple recommendations for everyday cravings.\nNothing fancy. Just food worth making.'
    }
  />
)

function SearchPage() {
  const [query, setQuery] = useState('tomato')
  const [open, setOpen] = useState(true)
  const items = searchRecipeSuggestions(recipeSuggestions, query)

  return (
    <PageContent serverRenderedAt="2026-11-15T10:25:43Z">
      {hero}
      <RecipeSearch
        label="Search recipes"
        placeholder="Search recipes…"
        value={query}
        onValueChange={setQuery}
        items={items}
        suggestionsLabel="Suggested recipes"
        formatSuggestionCount={(count) => `Suggested recipes (${count})`}
        loadingMessage="Searching recipes…"
        emptyMessage="No recipes found"
        open={open && query.trim().length > 0}
        onOpenChange={setOpen}
      />
      <ContentSection
        heading="Good food for every day"
        paragraphs={[
          'Simple recommendations for everyday cravings. Find your next weeknight dinner or a better lunch.',
        ]}
      />
    </PageContent>
  )
}

const meta = {
  title: 'Layout/SiteLayout',
  component: SiteLayout,
  parameters: {
    docs: {
      description: {
        component:
          'Provides the full-height site layout with a built-in branded header, optional badge, navigation, skip link, and footer. badgeTone defaults to info (blue); highlight uses purple. environmentLabel adds a neutral slate badge beside it; badges wrap together below the logo when space is limited. Supply branding, navigation, and footer content through one site object and page content as children. The main area fills the remaining viewport. Navigation wraps on narrow screens and footer content stacks below 640px. Use the account slot to supply the header account control. The built-in control shows a skeleton during isLoadingAuth and the account menu when initial and onSignOut are provided. isLoggedIn remains informational.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'site',
        'currentHref',
        'badge',
        'badgeTone',
        'environmentLabel',
        'children',
        'isLoggedIn',
        'isLoadingAuth',
        'initial',
      ],
    },
  },
  args: {
    site: {
      branding: { siteName: 'Small bites.' },
      navigation: {
        links: [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Contact us', href: '/contact' },
        ],
      },
      footer: {
        tagline: 'Small bites. Good food, simply put.',
        description: 'A little food blog · 2026',
      },
    },
    currentHref: '/',
    isLoggedIn: false,
    onSignOut: action('onSignOut'),
    badge: undefined,
    badgeTone: 'info',
    children: 'hero',
  },
  argTypes: {
    site: { control: 'object' },
    currentHref: { control: 'text' },
    isLoggedIn: { control: 'boolean' },
    isLoadingAuth: { control: 'boolean' },
    initial: { control: 'text' },
    badge: { control: 'text' },
    badgeTone: { control: 'select', options: ['info', 'highlight'] },
    environmentLabel: { control: 'text' },
    children: {
      control: 'select',
      options: ['hero', 'search', 'short'],
      mapping: { hero, search: <SearchPage />, short: 'Good food, simply put.' },
    },
  },
} satisfies Meta<typeof SiteLayout>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const LoggedIn: Story = { args: { isLoggedIn: true, initial: 'K' } }
export const LoginInProgress: Story = { args: { isLoadingAuth: true } }
export const AccountSlot: Story = {
  args: { account: <TextLink href="/account">Manage account</TextLink> },
}
export const SearchSuggestions: Story = {
  args: { children: 'search' },
  parameters: {
    docs: {
      description: {
        story:
          'A complete page with the recipe search open on initial load. The cream suggestions panel stands out against the light warm gray background, and the page uses the shared 960px content width on larger screens.',
      },
    },
  },
}

export const WithBadge: Story = {
  args: { badge: 'ISR + CSR' },
}

export const HighlightedBadge: Story = {
  args: { badge: 'ISR + Streaming', badgeTone: 'highlight' },
}

export const Production: Story = {
  args: { badge: 'ISR + Streaming', badgeTone: 'highlight', environmentLabel: 'Production' },
}
