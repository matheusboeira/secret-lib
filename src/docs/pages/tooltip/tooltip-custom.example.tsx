import { Tooltip } from 'secret-lib'

export const TooltipCustom = () => {
  return (
    <Tooltip
      offset={{ x: 16, y: 20 }}
      classNames={{
        content: 'bg-blue-600 dark:bg-blue-600 text-white border-none'
      }}
      content={(isVisible) => (
        <div className="flex flex-col py-1 text-xs">
          <span className="font-semibold">Custom tooltip</span>
          <span>{isVisible ? 'Visible now' : 'Hiding...'}</span>
        </div>
      )}
    >
      <span className="rounded-lg border border-dashed border-zinc-400 px-6 py-4 text-sm">
        Hover me
      </span>
    </Tooltip>
  )
}
