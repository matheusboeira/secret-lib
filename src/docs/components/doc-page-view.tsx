import type { DocPage } from '../doc-page'
import { ApiTable } from './api-table'
import { CodeBlock } from './code-block'
import { ExamplePreview } from './example-preview'

type DocPageViewProps = {
  page: DocPage
}

export const DocPageView = ({ page }: DocPageViewProps) => {
  return (
    <article className="flex flex-col gap-12">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
          {page.group}
        </span>
        <h1 className="text-4xl font-bold tracking-tight">{page.name}</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          {page.description}
        </p>
      </header>
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Import</h2>
        <CodeBlock code={page.importCode} />
      </section>
      <section className="flex flex-col gap-10">
        <h2 className="text-2xl font-semibold">Usage</h2>
        {page.examples.map((example) => (
          <ExamplePreview key={example.title} example={example} />
        ))}
      </section>
      <section className="flex flex-col gap-8">
        <h2 className="text-2xl font-semibold">API</h2>
        {page.api.map((table) => (
          <ApiTable key={table.title} table={table} />
        ))}
      </section>
    </article>
  )
}
