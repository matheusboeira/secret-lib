import type { DocPage } from '../../doc-page'
import { UseShakeAnimationBasic } from './use-shake-animation-basic.example'
import useShakeAnimationBasicCode from './use-shake-animation-basic.example.tsx?raw'

export const useShakeAnimationPage: DocPage = {
  slug: 'use-shake-animation',
  name: 'useShakeAnimation',
  group: 'Hooks',
  description:
    'Shakes an element and tints it red for a moment, a quick way to point at an invalid field.',
  importCode: "import { useShakeAnimation } from 'secret-lib'",
  examples: [
    {
      title: 'Form validation',
      Preview: UseShakeAnimationBasic,
      code: useShakeAnimationBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'ref',
          type: 'RefObject<HTMLElement | null>',
          description: 'The element to shake.'
        },
        {
          name: 'undoIn',
          type: 'number',
          defaultValue: '900',
          description: 'Milliseconds until the classes are removed.'
        },
        {
          name: 'classList',
          type: 'string[]',
          defaultValue: '[]',
          description: 'Extra classes added while it shakes.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: 'shake',
          type: '() => void',
          description: 'Starts the animation. Ignored while one is running.'
        }
      ]
    }
  ]
}
