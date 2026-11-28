import type { StoryObj } from '@storybook/react-vite'

export const mobileViewport = {
  parameters: {
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' } },
      },
    },
  },
  globals: { viewport: { value: 'mobile', isRotated: false } },
} satisfies Pick<StoryObj, 'parameters' | 'globals'>
