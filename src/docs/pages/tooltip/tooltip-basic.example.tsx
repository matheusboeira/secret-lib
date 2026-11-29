import { Tooltip } from 'secret-lib'

export const TooltipBasic = () => {
  return (
    <Tooltip content="I follow your cursor">
      <span className="rounded-lg border border-dashed border-zinc-400 px-6 py-4 text-sm">
        Hover me
      </span>
    </Tooltip>
  )
}
