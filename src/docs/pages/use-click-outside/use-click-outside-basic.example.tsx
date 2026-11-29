import { useRef } from 'react'
import { useClickOutside, useDisclosure } from 'secret-lib'

const ACTIONS = ['Edit', 'Duplicate', 'Archive']

export const UseClickOutsideBasic = () => {
  const menuRef = useRef<HTMLDivElement>(null)
  const { isOpen, onClose, onOpenChange } = useDisclosure()

  useClickOutside({ ref: menuRef, handler: onClose, isEnabled: isOpen })

  return (
    <div ref={menuRef} className="relative flex h-40 flex-col items-center">
      <button type="button" onClick={onOpenChange}>
        Actions
      </button>
      {isOpen && (
        <ul className="absolute top-11 flex w-40 flex-col rounded-xl border border-zinc-200 bg-white p-1 text-sm shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
          {ACTIONS.map((action) => (
            <li
              key={action}
              className="rounded-lg px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {action}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
