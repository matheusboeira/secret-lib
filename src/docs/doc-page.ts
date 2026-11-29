import type { ComponentType } from 'react'

export const DOC_GROUPS = ['Components', 'Hooks'] as const

export type DocExample = {
  title: string
  description?: string
  Preview: ComponentType
  code: string
}

export type DocApiRow = {
  name: string
  type: string
  defaultValue?: string
  description: string
}

export type DocApiTable = {
  title: string
  rows: DocApiRow[]
}

export type DocPage = {
  slug: string
  name: string
  group: DocGroup
  description: string
  importCode: string
  examples: DocExample[]
  api: DocApiTable[]
}

export type DocGroup = (typeof DOC_GROUPS)[number]
