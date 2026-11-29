import { Autocomplete } from 'secret-lib'

const COUNTRIES = [
  'Argentina',
  'Brazil',
  'Canada',
  'Germany',
  'Japan',
  'Portugal'
]

export const AutocompleteSingle = () => {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete
        label="Country"
        mode="single"
        items={COUNTRIES}
        description="Only one country can be selected."
        isRequired
      >
        {(country) => country}
      </Autocomplete>
    </div>
  )
}
