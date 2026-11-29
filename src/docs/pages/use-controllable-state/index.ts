import type { DocPage } from '../../doc-page'
import { UseControllableStateBasic } from './use-controllable-state-basic.example'
import useControllableStateBasicCode from './use-controllable-state-basic.example.tsx?raw'

export const useControllableStatePage: DocPage = {
  slug: 'use-controllable-state',
  name: 'useControllableState',
  group: 'Hooks',
  description:
    'Lets a component own its state or take it from props, the same way native inputs accept value or defaultValue.',
  importCode: "import { useControllableState } from 'secret-lib'",
  examples: [
    {
      title: 'Controlled and uncontrolled',
      Preview: UseControllableStateBasic,
      code: useControllableStateBasicCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'value',
          type: 'T',
          description:
            'The controlled value. When set, the internal state is ignored.'
        },
        {
          name: 'defaultValue',
          type: 'T',
          description: 'The initial value when uncontrolled.'
        },
        {
          name: 'onChange',
          type: '(value: T) => void',
          description: 'Called with every new value.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: '[0] value',
          type: 'T',
          description: 'The current value.'
        },
        {
          name: '[1] setValue',
          type: 'Dispatch<SetStateAction<T>>',
          description: 'Sets the value, accepting an updater function.'
        }
      ]
    }
  ]
}
