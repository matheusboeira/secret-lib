import { Star } from 'lucide-react'
import { Autocomplete, Chip, Tooltip } from 'secret-lib'

type Tag = {
  name: string
  isFavorite: boolean
}

const TAGS: Tag[] = ['design', 'frontend', 'backend', 'devops', 'mobile'].map(
  (name) => ({ name, isFavorite: false })
)

export const AutocompleteRenderValue = () => {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete
        label="Tags"
        items={TAGS}
        renderValue={(tag, { onClearItem, onUpdateItem }) => (
          <Tooltip
            content={
              tag.isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            onClick={() =>
              onUpdateItem({ ...tag, isFavorite: !tag.isFavorite })
            }
          >
            <Chip onClose={onClearItem}>
              {tag.isFavorite && <Star className="size-3 fill-current" />}
              {tag.name}
            </Chip>
          </Tooltip>
        )}
      >
        {(tag) => tag.name}
      </Autocomplete>
    </div>
  )
}
