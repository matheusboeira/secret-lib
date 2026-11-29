import { useDisclosure } from 'secret-lib'

export const UseDisclosureBasic = () => {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure()

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        <button type="button" onClick={onOpen}>
          Open
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
        <button type="button" onClick={onOpenChange}>
          Toggle
        </button>
      </div>
      <span className="text-sm">
        The panel is <strong>{isOpen ? 'open' : 'closed'}</strong>
      </span>
    </div>
  )
}
