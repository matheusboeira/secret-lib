import type { DocPage } from '../../doc-page'
import { ChipBasic } from './chip-basic.example'
import chipBasicCode from './chip-basic.example.tsx?raw'
import { ChipClosable } from './chip-closable.example'
import chipClosableCode from './chip-closable.example.tsx?raw'

export const chipPage: DocPage = {
  slug: 'chip',
  name: 'Chip',
  group: 'Components',
  description:
    'A compact element that represents a value, like a tag or a selected option.',
  importCode: "import { Chip } from 'secret-lib'",
  examples: [
    { title: 'Basic', Preview: ChipBasic, code: chipBasicCode },
    {
      title: 'Closable',
      description:
        'Passing onClose shows the close button. Use isClosable to force it on or off.',
      Preview: ChipClosable,
      code: chipClosableCode
    }
  ],
  api: [
    {
      title: 'Chip props',
      rows: [
        {
          name: 'children',
          type: 'ReactNode',
          description: 'The content of the chip.'
        },
        {
          name: 'onClose',
          type: '() => void',
          description: 'Called when the close button is pressed.'
        },
        {
          name: 'isClosable',
          type: 'boolean',
          defaultValue: 'Boolean(onClose)',
          description: 'Whether the close button is shown.'
        },
        {
          name: '...props',
          type: "ComponentProps<'div'>",
          description: 'Any other prop is passed to the root div.'
        }
      ]
    }
  ]
}
