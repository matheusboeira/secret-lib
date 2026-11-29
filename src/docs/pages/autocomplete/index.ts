import type { DocPage } from '../../doc-page'
import { AutocompleteBasic } from './autocomplete-basic.example'
import autocompleteBasicCode from './autocomplete-basic.example.tsx?raw'
import { AutocompleteControlled } from './autocomplete-controlled.example'
import autocompleteControlledCode from './autocomplete-controlled.example.tsx?raw'
import { AutocompleteLargeList } from './autocomplete-large-list.example'
import autocompleteLargeListCode from './autocomplete-large-list.example.tsx?raw'
import { AutocompleteRenderValue } from './autocomplete-render-value.example'
import autocompleteRenderValueCode from './autocomplete-render-value.example.tsx?raw'
import { AutocompleteSingle } from './autocomplete-single.example'
import autocompleteSingleCode from './autocomplete-single.example.tsx?raw'

export const autocompletePage: DocPage = {
  slug: 'autocomplete',
  name: 'Autocomplete',
  group: 'Components',
  description:
    'A searchable select with fuzzy filtering, keyboard navigation, multiple selection, custom values and a virtualized list.',
  importCode: "import { Autocomplete } from 'secret-lib'",
  examples: [
    {
      title: 'Basic',
      description:
        'Items can be strings or objects. Children render each item in the list and in the selected chips.',
      Preview: AutocompleteBasic,
      code: autocompleteBasicCode
    },
    {
      title: 'Single selection',
      Preview: AutocompleteSingle,
      code: autocompleteSingleCode
    },
    {
      title: 'Controlled with custom values',
      description:
        'For object items, allowCustomValues builds the new item from what was typed.',
      Preview: AutocompleteControlled,
      code: autocompleteControlledCode
    },
    {
      title: 'Custom selected values',
      description:
        'renderValue replaces the default chip and receives handlers to remove or update the item.',
      Preview: AutocompleteRenderValue,
      code: autocompleteRenderValueCode
    },
    {
      title: 'Large lists',
      description:
        'The menu is virtualized, so thousands of items open and filter without lag.',
      Preview: AutocompleteLargeList,
      code: autocompleteLargeListCode
    }
  ],
  api: [
    {
      title: 'Autocomplete props',
      rows: [
        {
          name: 'items',
          type: 'T[]',
          description: 'The options to search and select from.'
        },
        {
          name: 'children',
          type: '(item: T) => ReactNode',
          description: 'Renders an item in the list and in the default chip.'
        },
        {
          name: 'selectedItems',
          type: 'T[]',
          description: 'The selected items, for controlled usage.'
        },
        {
          name: 'onSelectionChange',
          type: '(items: T[]) => void',
          description: 'Called with the new selection.'
        },
        {
          name: 'mode',
          type: "'single' | 'multiple'",
          defaultValue: "'multiple'",
          description: 'How many items can be selected.'
        },
        {
          name: 'allowCustomValues',
          type: 'boolean | ((value: string) => T)',
          description:
            'Lets the user add what was typed. A boolean for string items, a function that builds the item otherwise.'
        },
        {
          name: 'renderValue',
          type: '(item: T, handlers: { onClearItem, onUpdateItem }) => ReactNode',
          description: 'Renders a selected item instead of the default chip.'
        },
        {
          name: 'label',
          type: 'ReactNode',
          description: 'The label above the field.'
        },
        {
          name: 'placeholder',
          type: 'string',
          defaultValue: "'Search for...'",
          description: 'The placeholder of the search input.'
        },
        {
          name: 'description',
          type: 'ReactNode',
          description: 'Helper text below the field.'
        },
        {
          name: 'emptyContent',
          type: 'ReactNode',
          defaultValue: "'No items found.'",
          description: 'Shown when no item matches the search.'
        },
        {
          name: 'isRequired',
          type: 'boolean',
          description: 'Marks the label as required.'
        },
        {
          name: 'classNames',
          type: 'Partial<Record<Slot, ClassValue>>',
          description:
            'Classes for each slot: baseWrapper, label, input, selectedItemsWrapper, buttonItem, menuItemsWrapper, emptyContentWrapper, descriptionWrapper, checkedIcon, clearAndOpenButton.'
        },
        {
          name: 'onFocus',
          type: '() => void',
          description: 'Called when the search input gets focus.'
        },
        {
          name: 'onBlur',
          type: '() => void',
          description: 'Called when the search input loses focus.'
        },
        {
          name: 'ref',
          type: 'Ref<HTMLInputElement>',
          description: 'A ref to the search input.'
        }
      ]
    }
  ]
}
