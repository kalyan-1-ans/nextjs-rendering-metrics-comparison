import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkipLink } from './skip-link'

const meta = {
  title: 'Accessibility/SkipLink',
  component: SkipLink,
  args: { href: '#main-content', children: 'Skip to main content' },
  argTypes: {
    href: { control: 'text', description: 'Fragment link to the main content destination.' },
    children: { control: 'text' },
  },
  parameters: { controls: { include: ['href', 'children'] } },
  render: (args) => (
    <>
      <SkipLink {...args} />
      <p className="mb-8 text-sm">
        Press Tab to reveal the skip link, then Enter to jump to the main content.
      </p>
      <main id={(args.href ?? '#main-content').replace(/^#/, '')} tabIndex={-1}>
        Main content destination
      </main>
    </>
  ),
} satisfies Meta<typeof SkipLink>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
