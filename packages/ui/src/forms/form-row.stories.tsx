import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { FormRow } from './form'
import { FormField } from './form-field'
import { TextInput } from './text-input'

function ExampleFields({ includeEmail = true }: { includeEmail?: boolean }) {
  const id = useId()
  return (
    <>
      <FormField label="Name" htmlFor={`${id}-name`}>
        <TextInput id={`${id}-name`} autoComplete="name" />
      </FormField>
      {includeEmail ? (
        <FormField label="Email" htmlFor={`${id}-email`}>
          <TextInput id={`${id}-email`} type="email" autoComplete="email" />
        </FormField>
      ) : null}
    </>
  )
}
const fields = { nameAndEmail: <ExampleFields />, nameOnly: <ExampleFields includeEmail={false} /> }
const meta = {
  title: 'Forms and Input/FormRow',
  component: FormRow,
  args: { children: 'nameAndEmail' },
  argTypes: { children: { control: 'select', options: Object.keys(fields), mapping: fields } },
  parameters: {
    docs: {
      description: {
        component:
          'Arranges related fields in two equal columns from 640px, stacking them on smaller screens. Rows size to their content without a minimum height. Use it inside Form for short fields such as name and email; it controls layout and spacing only.',
      },
    },
    controls: { include: ['children'] },
  },
} satisfies Meta<typeof FormRow>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story: 'Name and email stack vertically below 640px instead of sharing a two-column row.',
      },
    },
  },
}
