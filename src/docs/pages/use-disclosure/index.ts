import type { DocPage } from '../../doc-page'
import { UseDisclosureBasic } from './use-disclosure-basic.example'
import useDisclosureBasicCode from './use-disclosure-basic.example.tsx?raw'

export const useDisclosurePage: DocPage = {
  slug: 'use-disclosure',
  name: 'useDisclosure',
  group: 'Hooks',
  description:
    'Handles the open state of modals, drawers, menus and anything else that opens and closes.',
  importCode: "import { useDisclosure } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      Preview: UseDisclosureBasic,
      code: useDisclosureBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'defaultOpen',
          type: 'boolean',
          defaultValue: 'false',
          description: 'The initial open state.'
        },
        {
          name: 'onOpen',
          type: '() => void',
          description: 'Called when onOpen opens it.'
        },
        {
          name: 'onClose',
          type: '() => void',
          description: 'Called when onClose closes it.'
        },
        {
          name: 'onOpenChange',
          type: '() => void',
          description: 'Called when onOpenChange toggles it.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        { name: 'isOpen', type: 'boolean', description: 'Whether it is open.' },
        { name: 'onOpen', type: '() => void', description: 'Opens it.' },
        { name: 'onClose', type: '() => void', description: 'Closes it.' },
        {
          name: 'onOpenChange',
          type: '() => void',
          description: 'Toggles it.'
        }
      ]
    }
  ]
}
