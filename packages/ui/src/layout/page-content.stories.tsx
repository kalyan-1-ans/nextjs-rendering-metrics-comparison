import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextLink } from '../navigation/text-link'
import { PageIntroduction } from '../content/page-introduction'
import { ContentSection } from '../content/content-section'
import { PageContent } from './page-content'

const meta = {
  title: 'Layout/PageContent',
  component: PageContent,
  parameters: {
    docs: {
      description: {
        component:
          'A page body container with 24px gaps between items below 640px and 38px on larger screens, responsive vertical padding, and built-in page timestamps. Supply the render time; created and updated dates are shown when available. It inherits the shared content width and 16px mobile gutters from ContentContainer. Nested content containers reuse this mobile gutter.',
      },
    },
    layout: 'fullscreen',
    controls: {
      include: [
        'as',
        'width',
        'children',
        'createdAt',
        'updatedAt',
        'serverRenderedAt',
        'timestampLabels',
      ],
    },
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
            <ContentSection
              heading="Nothing fancy. That’s the idea."
              paragraphs={[
                'Small bites is about everyday food: a reliable bowl of pasta, a better lunch, and simple ingredients that work well together. Short recommendations, a few useful tips, and no long stories before the good part.',
              ]}
            />
            <ContentSection
              heading="A small blog, on purpose."
              paragraphs={[
                'Small Bites is a demo recipe blog, built to explore different ways of rendering the same content with Next.js.',
              ]}
            />
            <TextLink href="#home">← Back to all recommendations</TextLink>
          </>
        ),
        short: (
          <ContentSection
            heading="A small blog, on purpose."
            paragraphs={['Good food, simply put.']}
          />
        ),
      },
    },
    createdAt: { control: 'text' },
    updatedAt: { control: 'text' },
    serverRenderedAt: { control: 'text' },
    timestampLabels: {
      control: 'object',
      description: 'Display labels using createdLabel, updatedLabel, and renderedLabel.',
    },
  },
  args: {
    children: 'example',
    createdAt: '2026-11-01T09:05:12Z',
    updatedAt: '2026-11-12T14:06:27Z',
    serverRenderedAt: '2026-11-15T10:25:43Z',
    timestampLabels: {
      createdLabel: 'Created',
      updatedLabel: 'Updated',
      renderedLabel: 'Rendered',
    },
  },
} satisfies Meta<typeof PageContent>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
