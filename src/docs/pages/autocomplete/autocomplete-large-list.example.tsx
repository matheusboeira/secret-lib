import { Autocomplete } from 'secret-lib'

const ITEM_COUNT = 10_000

const ITEMS = Array.from(
  { length: ITEM_COUNT },
  (_, index) => `Item ${index + 1}`
)

export const AutocompleteLargeList = () => {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete
        label="10,000 items"
        items={ITEMS}
        description="Only the visible rows are rendered, so the list stays fast."
      >
        {(item) => item}
      </Autocomplete>
    </div>
  )
}
