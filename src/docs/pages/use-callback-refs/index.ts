import type { DocPage } from '../../doc-page'
import { UseCallbackRefsBasic } from './use-callback-refs-basic.example'
import useCallbackRefsBasicCode from './use-callback-refs-basic.example.tsx?raw'

export const useCallbackRefsPage: DocPage = {
  slug: 'use-callback-refs',
  name: 'useCallbackRefs',
  group: 'Hooks',
  description:
    'Turns callbacks into stable functions that always call their latest version, so effects do not restart when they change.',
  importCode: "import { useCallbackRefs } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      description:
        'The interval is created once, yet onTick always sees the current count.',
      Preview: UseCallbackRefsBasic,
      code: useCallbackRefsBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'callbacks',
          type: 'Partial<Record<string, (...args) => any>>',
          description: 'An object of callbacks to stabilize.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: '{ [key]: callback }',
          type: 'Partial<T>',
          description:
            'The same keys, each with a function whose identity never changes.'
        }
      ]
    }
  ]
}
