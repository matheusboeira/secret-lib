import { useState } from 'react'
import { Autocomplete } from 'secret-lib'

type User = {
  name: string
  role: string
}

const USERS: User[] = [
  { name: 'Ada Lovelace', role: 'Mathematician' },
  { name: 'Alan Turing', role: 'Computer scientist' },
  { name: 'Grace Hopper', role: 'Admiral' },
  { name: 'Linus Torvalds', role: 'Engineer' }
]

export const AutocompleteControlled = () => {
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Autocomplete
        label="Members"
        items={USERS}
        selectedItems={selectedUsers}
        onSelectionChange={setSelectedUsers}
        allowCustomValues={(name) => ({ name, role: 'Guest' })}
        description="Type a name that is not listed and press Enter to add it."
        emptyContent="Nobody found. Press Enter to add."
      >
        {(user) => (
          <div className="flex flex-col py-1">
            <span className="text-sm">{user.name}</span>
            <span className="text-xs text-zinc-500">{user.role}</span>
          </div>
        )}
      </Autocomplete>
      <span className="text-sm text-zinc-500">
        Selected: {selectedUsers.map((user) => user.name).join(', ') || 'none'}
      </span>
    </div>
  )
}
