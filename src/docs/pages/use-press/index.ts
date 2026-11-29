import type { DocPage } from '../../doc-page'
import { UsePressBasic } from './use-press-basic.example'
import usePressBasicCode from './use-press-basic.example.tsx?raw'

export const usePressPage: DocPage = {
  slug: 'use-press',
  name: 'usePress',
  group: 'Hooks',
  description:
    'Makes any element pressable by mouse, touch and keyboard (Enter and Space), with the button role and focus.',
  importCode: "import { usePress } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      Preview: UsePressBasic,
      code: usePressBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'onPress',
          type: '(event?: SyntheticEvent) => void',
          description: 'Called when the element is pressed.'
        },
        {
          name: 'onPressStart',
          type: '(event?: SyntheticEvent) => void',
          description: 'Called when a press starts.'
        },
        {
          name: 'onPressEnd',
          type: '(event?: SyntheticEvent) => void',
          description: 'Called when a press ends.'
        },
        {
          name: 'onKeyDown',
          type: '(event: KeyboardEvent) => void',
          description: 'Called on every key down, after the press handling.'
        },
        {
          name: 'tabIndex',
          type: 'number',
          defaultValue: '0',
          description: 'The tab index of the element.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: 'props',
          type: '{ onClick, onTouchStart, onTouchEnd, onKeyDown, tabIndex, role }',
          description: 'Spread them on the element.'
        }
      ]
    }
  ]
}
