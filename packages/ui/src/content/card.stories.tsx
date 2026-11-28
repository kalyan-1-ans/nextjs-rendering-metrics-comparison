import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../forms/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
  CardFooter,
} from './card'

const examples = {
  default: (
    <>
      <CardHeader>
        <CardTitle>A few good things</CardTitle>
        <CardDescription>A simple content container.</CardDescription>
      </CardHeader>
      <CardContent>Use children to compose the content.</CardContent>
    </>
  ),
  footer: (
    <>
      <CardHeader>
        <CardTitle>Good food, simply put.</CardTitle>
      </CardHeader>
      <CardContent>Nothing fancy. Just food worth making.</CardContent>
      <CardFooter>Supporting information</CardFooter>
    </>
  ),
  action: (
    <>
      <CardHeader>
        <CardTitle>A few good things</CardTitle>
        <CardDescription>A simple content container.</CardDescription>
        <CardAction>
          <Button>Read more</Button>
        </CardAction>
      </CardHeader>
      <CardContent>Use children to compose the content.</CardContent>
    </>
  ),
}
const meta = {
  title: 'Content/Card',
  component: Card,
  subcomponents: { CardHeader, CardTitle, CardDescription, CardContent, CardAction, CardFooter },
  args: { size: 'default', children: 'default' },
  argTypes: {
    size: { control: 'select', options: ['default', 'sm'] },
    children: { control: 'select', options: Object.keys(examples), mapping: examples },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A surface for composing related content with header, body, action, and footer parts. The size prop adjusts spacing; compose content through children rather than separate title or footer props.',
      },
    },
    controls: { include: ['size', 'children'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const WithFooter: Story = { args: { children: 'footer' } }
export const WithAction: Story = { args: { children: 'action' } }
