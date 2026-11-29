import type { DocPage } from '../../doc-page'
import { UseDebounceBasic } from './use-debounce-basic.example'
import useDebounceBasicCode from './use-debounce-basic.example.tsx?raw'
import { UseDebounceListenerExample } from './use-debounce-listener.example'
import useDebounceListenerCode from './use-debounce-listener.example.tsx?raw'

export const useDebouncePage: DocPage = {
  slug: 'use-debounce',
  name: 'useDebounce',
  group: 'Hooks',
  description:
    'Delays a callback until the calls stop for a while. Other components can follow the debounce state through useDebounceListener.',
  importCode: "import { useDebounce, useDebounceListener } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      Preview: UseDebounceBasic,
      code: useDebounceBasicCode
    },
    {
      title: 'Listening from another component',
      description:
        'With debounceEventName, the debounce state is sent as a DOM event that useDebounceListener reads anywhere.',
      Preview: UseDebounceListenerExample,
      code: useDebounceListenerCode
    }
  ],
  api: [
    {
      title: 'useDebounce parameters',
      rows: [
        {
          name: 'onChange',
          type: '(...args: T) => void',
          description: 'Called with the last arguments once the delay passes.'
        },
        {
          name: 'onFinish',
          type: '(args: T) => void',
          description: 'Called when a debounce cycle ends.'
        },
        {
          name: 'delay',
          type: 'number',
          defaultValue: '1000',
          description: 'Milliseconds to wait after the last call.'
        },
        {
          name: 'debounceEventName',
          type: 'string',
          description: 'The name of the DOM event that broadcasts isDebouncing.'
        },
        {
          name: 'immediateOptions',
          type: '{ triggerOnFinish?: boolean }',
          defaultValue: '{ triggerOnFinish: true }',
          description:
            'Whether onChangeImmediate still waits the delay to call onFinish.'
        }
      ]
    },
    {
      title: 'useDebounce returns',
      rows: [
        {
          name: 'isDebouncing',
          type: 'boolean',
          description: 'Whether a call is waiting.'
        },
        {
          name: 'onDebounceChange',
          type: '(...args: T) => void',
          description: 'Schedules onChange with these arguments.'
        },
        {
          name: 'onChangeImmediate',
          type: '(...args: T) => void',
          description: 'Calls onChange right away and cancels the pending call.'
        }
      ]
    },
    {
      title: 'useDebounceListener',
      rows: [
        {
          name: 'debounceEventName',
          type: 'string',
          description: 'The event name given to useDebounce.'
        },
        {
          name: 'returns',
          type: 'boolean',
          description: 'Whether that debounce is waiting.'
        }
      ]
    }
  ]
}
