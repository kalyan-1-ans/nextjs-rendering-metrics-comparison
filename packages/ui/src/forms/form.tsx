import type { ComponentProps } from 'react'

export function Form(props: Omit<ComponentProps<'form'>, 'className'>) {
  return <form className="flex flex-col gap-6" {...props} />
}

export function FormRow(props: Omit<ComponentProps<'div'>, 'className'>) {
  return <div className="grid gap-5 sm:grid-cols-2 sm:gap-6" {...props} />
}
