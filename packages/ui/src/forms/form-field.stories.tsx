import { mobileViewport } from '../../.storybook/viewports'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId, useState, type ReactNode } from 'react'
import { FormField, type FormFieldProps } from './form-field'
import { TextInput } from './text-input'
import { TextArea } from './text-area'
import { SearchInput } from './search-input'
import { Checkbox } from './checkbox'
import { Radio, RadioGroup } from './radio'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './select'
import { ChoiceLabel } from '../lib/choice-label'

type FieldKind =
  | 'textInput'
  | 'textArea'
  | 'searchInput'
  | 'checkbox'
  | 'checkboxGroup'
  | 'radioGroup'
  | 'radioButtons'
  | 'select'
type FieldExampleProps = Pick<FormFieldProps, 'label' | 'legend' | 'invalid' | 'errorMessage'> & {
  kind?: FieldKind
  selected: boolean
}

function FieldExample({
  label,
  legend,
  invalid,
  errorMessage,
  kind = 'textInput',
  selected,
}: FieldExampleProps) {
  const id = useId()
  const [query, setQuery] = useState('a')
  let control: ReactNode

  switch (kind) {
    case 'textArea':
      control = <TextArea id={id} required placeholder="What’s on your mind?" />
      break
    case 'searchInput':
      control = (
        <SearchInput id={id} value={query} onValueChange={setQuery} placeholder="Search recipes" />
      )
      break
    case 'checkbox':
      control = <Checkbox id={id} name="preference" required />
      break
    case 'checkboxGroup':
      control = (
        <>
          <ChoiceLabel>
            <Checkbox name="diet" value="dairy-free" />
            Dairy-free
          </ChoiceLabel>
          <ChoiceLabel>
            <Checkbox name="diet" value="gluten-free" />
            Gluten-free
          </ChoiceLabel>
        </>
      )
      break
    case 'radioGroup':
    case 'radioButtons': {
      const variant = kind === 'radioButtons' ? 'button' : 'default'
      control = (
        <RadioGroup
          name={`${id}-diet`}
          defaultValue={selected ? 'any' : ''}
          layout={variant === 'button' ? 'inline' : 'stacked'}
        >
          {variant === 'button' ? (
            <>
              <Radio variant="button" value="any">
                Any diet
              </Radio>
              <Radio variant="button" value="vegetarian">
                Vegetarian
              </Radio>
            </>
          ) : (
            <>
              <ChoiceLabel>
                <Radio value="any" />
                Any diet
              </ChoiceLabel>
              <ChoiceLabel>
                <Radio value="vegetarian" />
                Vegetarian
              </ChoiceLabel>
            </>
          )}
        </RadioGroup>
      )
      break
    }
    case 'select':
      control = (
        <Select
          defaultValue={selected ? 'newest' : null}
          items={[
            { value: 'newest', label: 'Newest first' },
            { value: 'quickest', label: 'Quickest first' },
          ]}
        >
          <SelectTrigger id={id}>
            <SelectValue placeholder="Choose an order" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="quickest">Quickest first</SelectItem>
          </SelectContent>
        </Select>
      )
      break
    default:
      control = (
        <TextInput
          id={id}
          type="email"
          autoComplete="email"
          required
          placeholder="alex@example.com"
          defaultValue={invalid ? 'alex@' : ''}
        />
      )
  }

  const validationProps = { invalid, errorMessage, className: 'max-w-sm' }
  if (kind === 'checkboxGroup' || kind === 'radioGroup' || kind === 'radioButtons') {
    return (
      <FormField {...validationProps} legend={legend}>
        {control}
      </FormField>
    )
  }
  return (
    <FormField {...validationProps} label={label} htmlFor={id}>
      {control}
    </FormField>
  )
}

const meta = {
  title: 'Forms and Input/FormField',
  component: FormField,
  argTypes: {
    label: { control: 'text' },
    legend: { control: 'text' },
    invalid: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
  parameters: {
    controls: { include: ['label', 'invalid', 'errorMessage'] },
    docs: {
      description: {
        component:
          'Connects a visible label or group legend, its controls, and an optional error message. Use label and htmlFor for one input or legend for related choices; labels are slightly larger on mobile.',
      },
    },
  },
  args: {
    htmlFor: 'field-example',
    label: 'Email address',
    invalid: false,
    errorMessage: 'Enter a valid email address.',
  },
  render: (args, { parameters }) => (
    <FieldExample
      {...args}
      kind={parameters.fieldControl}
      selected={parameters.selected === true}
    />
  ),
} satisfies Meta<typeof FormField>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const InvalidTextInput: Story = { args: { invalid: true } }

export const TextAreaField: Story = {
  args: { label: 'Message', errorMessage: 'Enter a message before sending.' },
  parameters: { fieldControl: 'textArea' },
}
export const InvalidTextArea: Story = {
  ...TextAreaField,
  args: { ...TextAreaField.args, invalid: true },
}

export const SearchInputField: Story = {
  args: { label: 'Search recipes', errorMessage: 'Enter at least two characters to search.' },
  parameters: { fieldControl: 'searchInput' },
}
export const InvalidSearchInput: Story = {
  ...SearchInputField,
  args: { ...SearchInputField.args, invalid: true },
}

export const CheckboxField: Story = {
  args: { label: 'I agree to the terms', errorMessage: 'You must agree to the terms to continue.' },
  parameters: { fieldControl: 'checkbox' },
}
export const InvalidCheckbox: Story = {
  ...CheckboxField,
  args: { ...CheckboxField.args, invalid: true },
}

const groupControls = { controls: { include: ['legend', 'invalid', 'errorMessage'] } }
const groupArgs = { label: undefined, htmlFor: undefined, legend: 'Dietary preferences' }
export const CheckboxGroup: Story = {
  args: { ...groupArgs, errorMessage: 'Choose at least one preference.' },
  parameters: { ...groupControls, fieldControl: 'checkboxGroup' },
}
export const InvalidCheckboxGroup: Story = {
  ...CheckboxGroup,
  args: { ...CheckboxGroup.args, invalid: true },
}

export const RadioGroupField: Story = {
  args: { ...groupArgs, legend: 'Diet style', errorMessage: 'Choose a different diet style.' },
  parameters: { ...groupControls, fieldControl: 'radioGroup', selected: true },
}
export const InvalidRadioGroup: Story = {
  ...RadioGroupField,
  args: { ...RadioGroupField.args, invalid: true },
  parameters: { ...RadioGroupField.parameters, selected: false },
}
export const RadioButtonsField: Story = {
  ...RadioGroupField,
  parameters: { ...RadioGroupField.parameters, fieldControl: 'radioButtons' },
}
export const InvalidRadioButtons: Story = {
  ...RadioButtonsField,
  args: { ...RadioGroupField.args, invalid: true },
}

export const SelectField: Story = {
  args: { label: 'Sort recipes', errorMessage: 'Choose an available recipe order.' },
  parameters: { fieldControl: 'select', selected: true },
}
export const InvalidSelect: Story = {
  ...SelectField,
  args: { ...SelectField.args, invalid: true },
  parameters: { ...SelectField.parameters, selected: false },
}

export const Mobile: Story = {
  ...mobileViewport,
  parameters: {
    ...mobileViewport.parameters,
    docs: {
      description: {
        story:
          'The field label uses the larger mobile type size while keeping its input and message associations.',
      },
    },
  },
}
