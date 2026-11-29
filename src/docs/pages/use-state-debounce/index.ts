import type { DocPage } from '../../doc-page'
import { UseStateDebounceBasic } from './use-state-debounce-basic.example'
import useStateDebounceBasicCode from './use-state-debounce-basic.example.tsx?raw'

export const useStateDebouncePage: DocPage = {
  slug: 'use-state-debounce',
  name: 'useStateDebounce',
  group: 'Hooks',
  description:
    'A useState that also keeps a debounced copy of the value, updated once the changes settle.',
  importCode: "import { useStateDebounce } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      description:
        'The input stays responsive with value, while debouncedValue is safe to search or save with.',
      Preview: UseStateDebounceBasic,
      code: useStateDebounceBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'defaultValue',
          type: 'S',
          description: 'The initial value of both copies.'
        },
        {
          name: 'delay',
          type: 'number',
          defaultValue: '1000',
          description: 'Milliseconds to wait before updating debouncedValue.'
        },
        {
          name: 'onChange',
          type: '(value: S) => void',
          description: 'Called on every change.'
        },
        {
          name: 'onFinish',
          type: '(value: S) => void',
          description: 'Called with the settled value.'
        },
        {
          name: 'debounceEventName',
          type: 'string',
          description: 'Broadcasts isDebouncing, see useDebounceListener.'
        },
        {
          name: 'immediateOptions',
          type: '{ triggerOnFinish?: boolean }',
          defaultValue: '{ triggerOnFinish: true }',
          description: 'Whether setValue schedules onFinish.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: '[0] value',
          type: 'S',
          description: 'The current value.'
        },
        {
          name: '[1] setValue',
          type: '(value: S) => void',
          description: 'Sets the value and schedules the debounced copy.'
        },
        {
          name: '[2].debouncedValue',
          type: 'S',
          description: 'The value after it settled.'
        },
        {
          name: '[2].isDebouncing',
          type: 'boolean',
          description: 'Whether the debounced copy is behind.'
        },
        {
          name: '[2].onDebounceChange',
          type: '(value: S) => void',
          description: 'Debounces the value itself as well.'
        }
      ]
    }
  ]
}
