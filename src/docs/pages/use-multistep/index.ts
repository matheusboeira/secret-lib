import type { DocPage } from '../../doc-page'
import { UseMultistepBasic } from './use-multistep-basic.example'
import useMultistepBasicCode from './use-multistep-basic.example.tsx?raw'
import { UseMultistepElements } from './use-multistep-elements.example'
import useMultistepElementsCode from './use-multistep-elements.example.tsx?raw'

export const useMultistepPage: DocPage = {
  slug: 'use-multistep',
  name: 'useMultistep',
  group: 'Hooks',
  description:
    'Walks through a fixed number of steps, or a list of elements, with helpers for wizards and onboarding flows.',
  importCode: "import { useMultistep } from 'secret-lib'",
  examples: [
    {
      title: 'With a step count',
      description: 'Given a number, step is the current index.',
      Preview: UseMultistepBasic,
      code: useMultistepBasicCode
    },
    {
      title: 'With elements',
      description: 'Given an array of elements, step is the current element.',
      Preview: UseMultistepElements,
      code: useMultistepElementsCode
    }
  ],
  api: [
    {
      title: 'Parameters',
      rows: [
        {
          name: 'steps',
          type: 'number | ReactElement[]',
          description: 'How many steps there are, or the element of each step.'
        },
        {
          name: 'initialStep',
          type: 'number',
          defaultValue: '0',
          description: 'The index to start at.'
        }
      ]
    },
    {
      title: 'Returns',
      rows: [
        {
          name: '[0] step',
          type: 'number | ReactElement',
          description: 'The current index, or the current element.'
        },
        {
          name: 'currentIndex',
          type: 'number',
          description: 'The current index.'
        },
        { name: 'length', type: 'number', description: 'How many steps.' },
        {
          name: 'isFirstStep',
          type: 'boolean',
          description: 'Whether it is on the first step.'
        },
        {
          name: 'isLastStep',
          type: 'boolean',
          description: 'Whether it is on the last step.'
        },
        {
          name: 'canGoToNextStep',
          type: 'boolean',
          description: 'Whether there is a next step.'
        },
        {
          name: 'canGoToPreviousStep',
          type: 'boolean',
          description: 'Whether there is a previous step.'
        },
        {
          name: 'goToNextStep',
          type: '() => void',
          description: 'Moves forward, if it can.'
        },
        {
          name: 'goToPreviousStep',
          type: '() => void',
          description: 'Moves back, if it can.'
        },
        {
          name: 'setStep',
          type: 'Dispatch<SetStateAction<number>>',
          description: 'Jumps to an index. Throws when it is out of range.'
        },
        { name: 'reset', type: '() => void', description: 'Goes back to 0.' }
      ]
    }
  ]
}
