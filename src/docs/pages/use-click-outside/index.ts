import type { DocPage } from '../../doc-page'
import { UseClickOutsideBasic } from './use-click-outside-basic.example'
import useClickOutsideBasicCode from './use-click-outside-basic.example.tsx?raw'

export const useClickOutsidePage: DocPage = {
  slug: 'use-click-outside',
  name: 'useClickOutside',
  group: 'Hooks',
  description:
    'Calls a handler when the user clicks or touches outside an element, or presses Escape.',
  importCode: "import { useClickOutside } from 'secret-lib'",
  examples: [
    {
      title: 'Dropdown',
      description: 'Open the menu, then click anywhere else or press Escape.',
      Preview: UseClickOutsideBasic,
      code: useClickOutsideBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'ref',
          type: 'RefObject<HTMLElement | null>',
          description: 'The element that counts as inside.'
        },
        {
          name: 'handler',
          type: '(event: MouseEvent | TouchEvent | KeyboardEvent) => void',
          description: 'Called on a click outside or on Escape.'
        },
        {
          name: 'isEnabled',
          type: 'boolean',
          description: 'Only listens while true.'
        }
      ]
    }
  ]
}
