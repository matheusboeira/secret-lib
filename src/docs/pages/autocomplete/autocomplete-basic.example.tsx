import { Autocomplete } from 'secret-lib'

const FRUITS = [
  'Apple',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Mango',
  'Orange',
  'Pear'
]

export const AutocompleteBasic = () => {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete
        label="Fruits"
        items={FRUITS}
        placeholder="Search fruits..."
      >
        {(fruit) => fruit}
      </Autocomplete>
    </div>
  )
}
