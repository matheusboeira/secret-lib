import { useState } from 'react'
import { Chip } from 'secret-lib'

const FRAMEWORKS = ['React', 'Vue', 'Svelte', 'Solid', 'Angular']

export const ChipClosable = () => {
  const [frameworks, setFrameworks] = useState(FRAMEWORKS)

  const remove = (framework: string) => {
    setFrameworks((current) => current.filter((item) => item !== framework))
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex min-h-7 flex-wrap justify-center gap-2">
        {frameworks.map((framework) => (
          <Chip key={framework} onClose={() => remove(framework)}>
            {framework}
          </Chip>
        ))}
      </div>
      <button
        type="button"
        disabled={frameworks.length === FRAMEWORKS.length}
        onClick={() => setFrameworks(FRAMEWORKS)}
      >
        Reset
      </button>
    </div>
  )
}
