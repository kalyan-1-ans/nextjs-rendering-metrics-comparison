import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextLink } from '../forms/text-link'
import { PageIntroduction } from '../content/page-introduction'
import { TextSection } from '../content/text-section'
import { PageTimestamps } from '../data-display/page-timestamps'
import { PageContent } from './page-content'

const meta = {
  title: 'Shared layout/PageContent',
  component: PageContent,
  parameters: {
    docs: {
      description: {
        component:
          'A page body container with responsive section spacing, vertical padding, and an optional timestamps slot. It inherits the shared content width and gutters from ContentContainer.',
      },
    },
    layout: 'fullscreen',
    controls: { include: ['as', 'width', 'children', 'timestamps'] },
  },
  argTypes: {
    as: { control: 'select', options: ['div', 'main', 'section'] },
    width: { control: 'select', options: ['content', 'wide'] },
    children: {
      control: 'select',
      options: ['example', 'short'],
      mapping: {
        example: (
          <>
            <PageIntroduction
              eyebrow="ABOUT SMALL BITES"
              heading={'Good food.\nA little less overthinking.'}
              description={
                'A small collection of things worth eating,\nfor people who just want a good meal.'
              }
            />
            <TextSection
              heading="Nothing fancy. That’s the idea."
              body="Small bites is about everyday food: a reliable bowl of pasta, a better lunch, and simple ingredients that work well together. Short recommendations, a few useful tips, and no long stories before the good part."
            />
            <TextSection
              heading="A small blog, on purpose."
              body="Small Bites is a demo recipe blog, built to explore different ways of rendering the same content with Next.js."
            />
            <TextLink href="#home">← Back to all recommendations</TextLink>
          </>
        ),
        short: <TextSection heading="A small blog, on purpose." body="Good food, simply put." />,
      },
    },
    timestamps: {
      control: 'select',
      options: ['shown', 'hidden'],
      mapping: {
        shown: (
          <PageTimestamps
            createdAt="2026-11-01T09:05:12Z"
            updatedAt="2026-11-12T14:06:27Z"
            renderedAt="2026-11-15T10:25:43Z"
          />
        ),
        hidden: null,
      },
    },
  },
  args: {
    as: 'div',
    width: 'content',
    children: 'example',
    timestamps: 'shown',
  },
} satisfies Meta<typeof PageContent>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'Page padding, section spacing, typography, and shared gutters adapt to the mobile viewport.',
      },
    },
  },
}
