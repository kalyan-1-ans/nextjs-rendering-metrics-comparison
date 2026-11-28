import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  Loader2Icon,
  MinusIcon,
  SearchIcon,
  XIcon,
} from 'lucide-react'
import { Icon } from './icon'

const icons = {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  Loader2Icon,
  MinusIcon,
  SearchIcon,
  XIcon,
}
type IconStoryArgs = {
  icon: keyof typeof icons
  label: string
  strokeWidth: number
  absoluteStrokeWidth: boolean
  color: string
}

const meta = {
  title: 'Brand and icons/Icon',
  component: Icon,
  argTypes: {
    strokeWidth: { control: { type: 'number', min: 0.5, max: 4, step: 0.25 } },
    absoluteStrokeWidth: { control: 'boolean' },
    color: { control: 'color' },
    icon: {
      options: Object.keys(icons),
      control: 'select',
    },
    label: {
      control: 'text',
      description:
        'Accessible name for a standalone icon. Leave empty when nearby text already describes it.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A consistent wrapper for Lucide interface icons. Icons are decorative by default; provide label when an icon needs its own accessible name.',
      },
    },
    controls: { include: ['icon', 'label', 'strokeWidth', 'absoluteStrokeWidth', 'color'] },
  },
} satisfies Meta<typeof Icon>
export default meta

// Controls store the icon name; the renderer resolves it to the React component.
type Story = StoryObj<IconStoryArgs>
export const Default: Story = {
  args: {
    icon: 'SearchIcon',
    label: '',
    strokeWidth: 2,
    absoluteStrokeWidth: false,
    color: '#242C26',
  },
  parameters: {
    docs: {
      source: {
        transform: (_code: string, { args }: { args: IconStoryArgs }) => {
          const label = args.label ? ` label={${JSON.stringify(args.label)}}` : ''
          return `<Icon icon={${args.icon}}${label} strokeWidth={${args.strokeWidth}} absoluteStrokeWidth={${args.absoluteStrokeWidth}} color={${JSON.stringify(args.color)}} />`
        },
      },
    },
  },
  render: ({ icon, ...args }) => <Icon icon={icons[icon]} {...args} />,
}

export const AvailableIcons: StoryObj = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(icons).map(([name, icon]) => (
        <li key={name} className="flex items-center gap-3 rounded-md border p-4">
          <Icon icon={icon} />
          <code className="text-sm">{name}</code>
        </li>
      ))}
    </ul>
  ),
}
