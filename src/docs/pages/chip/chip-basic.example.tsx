import { Chip } from 'secret-lib'

export const ChipBasic = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip>React</Chip>
      <Chip>TypeScript</Chip>
      <Chip>Tailwind CSS</Chip>
    </div>
  )
}
