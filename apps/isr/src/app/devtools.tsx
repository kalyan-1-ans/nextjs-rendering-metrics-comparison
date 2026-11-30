'use client'

import { DevTools as JotaiDevTools } from 'jotai-devtools'
import 'jotai-devtools/styles.css'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export default function Devtools() {
  return (
    <>
      <JotaiDevTools position="bottom-left" />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  )
}
