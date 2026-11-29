import { type FormEvent, useRef, useState } from 'react'
import { useShakeAnimation } from 'secret-lib'

export const UseShakeAnimationBasic = () => {
  const [email, setEmail] = useState('')
  const [hasSubscribed, setHasSubscribed] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const shake = useShakeAnimation({ ref: inputRef })

  const submit = (event: FormEvent) => {
    event.preventDefault()

    if (!email.includes('@')) {
      shake()
      return
    }

    setHasSubscribed(true)
  }

  return (
    <form onSubmit={submit} className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={email}
          placeholder="you@email.com"
          onChange={(event) => setEmail(event.target.value)}
          className="w-64 rounded-lg border border-zinc-200 bg-transparent px-3 py-1.5 text-sm outline-none focus-visible:border-blue-500 dark:border-zinc-800"
        />
        <button type="submit">Subscribe</button>
      </div>
      <span className="text-sm text-zinc-500">
        {hasSubscribed ? 'Subscribed!' : 'Submit without an @ to shake it.'}
      </span>
    </form>
  )
}
