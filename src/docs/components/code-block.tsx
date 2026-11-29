import { useThemeStore } from '@/components/theme/theme-initializer'
import { cn } from '@/lib/core/utils/cn'
import { Check, Copy } from 'lucide-react'
import { Highlight, themes } from 'prism-react-renderer'
import { useState } from 'react'

const COPIED_FEEDBACK_MS = 1500

type CodeBlockProps = {
  code: string
  className?: string
}

export const CodeBlock = ({ code, className }: CodeBlockProps) => {
  const [hasCopied, setHasCopied] = useState(false)
  const theme = useThemeStore((state) => state.theme)

  const isDark =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : theme === 'dark'

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setHasCopied(true)
    setTimeout(() => setHasCopied(false), COPIED_FEEDBACK_MS)
  }

  return (
    <div className={cn('group relative', className)}>
      <Highlight
        theme={isDark ? themes.oneDark : themes.oneLight}
        code={code.trimEnd()}
        language="tsx"
      >
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 pr-12 text-sm leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-zinc-100/5 dark:bg-zinc-900">
            <code>
              {tokens.map((line, lineIndex) => (
                <div key={lineIndex} {...getLineProps({ line })}>
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
      <button
        type="button"
        aria-label={hasCopied ? 'Copied' : 'Copy code'}
        onClick={copy}
        className={cn(
          'absolute right-2 top-2 rounded-lg p-2 text-zinc-400 transition',
          'hover:bg-zinc-200 hover:text-zinc-900',
          'dark:hover:bg-zinc-800 dark:hover:text-zinc-100',
          'outline-none focus-visible:outline-blue-500'
        )}
      >
        {hasCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
    </div>
  )
}
