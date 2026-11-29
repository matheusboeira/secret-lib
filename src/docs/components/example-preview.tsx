import { cn } from '@/lib/core/utils/cn'
import { useId, useState } from 'react'
import type { DocExample } from '../doc-page'
import { CodeBlock } from './code-block'

const TABS = ['Preview', 'Code'] as const

type ExamplePreviewProps = {
  example: DocExample
}

export const ExamplePreview = ({ example }: ExamplePreviewProps) => {
  const [tab, setTab] = useState<Tab>('Preview')
  const id = useId()
  const { title, description, Preview, code } = example

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        )}
      </div>
      <div
        role="tablist"
        className="flex w-fit gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900"
      >
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            id={`${id}-${item}`}
            aria-selected={tab === item}
            aria-controls={`${id}-panel`}
            onClick={() => setTab(item)}
            className={cn(
              'rounded-lg px-3 py-1 text-sm font-medium text-zinc-500 transition',
              'outline-none focus-visible:outline-blue-500',
              'aria-selected:bg-white aria-selected:text-black aria-selected:shadow-sm',
              'dark:aria-selected:bg-zinc-800 dark:aria-selected:text-white'
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`}>
        {tab === 'Preview' ? (
          <div className="doc-preview flex min-h-48 items-center justify-center rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
            <Preview />
          </div>
        ) : (
          <CodeBlock code={code} />
        )}
      </div>
    </section>
  )
}

type Tab = (typeof TABS)[number]
