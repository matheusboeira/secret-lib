import { DOC_GROUPS } from '../doc-page'
import { DOC_PAGES } from '../doc-pages'
import { CodeBlock } from './code-block'

const INSTALL_CODE = 'pnpm add secret-lib tailwind-merge@^2.6 clsx'

const TAILWIND_CODE = `export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/secret-lib/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class'
}`

export const Home = () => {
  return (
    <article className="flex flex-col gap-14">
      <header className="flex flex-col gap-4 pt-6">
        <h1 className="text-5xl font-bold tracking-tight">secret-lib</h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          A lightweight library of React components and hooks built on Tailwind
          CSS, focused on filling the gaps left by other libraries.
        </p>
        <div className="flex gap-2">
          <a
            href={`#/${DOC_PAGES[0]?.slug}`}
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black outline-none focus-visible:outline-blue-500"
          >
            Get started
          </a>
          <a
            href="https://github.com/matheusboeira/secret-lib"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900 outline-none focus-visible:outline-blue-500"
          >
            GitHub
          </a>
        </div>
      </header>
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Installation</h2>
        <CodeBlock code={INSTALL_CODE} />
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Then add the library to the content of your Tailwind config:
        </p>
        <CodeBlock code={TAILWIND_CODE} />
      </section>
      {DOC_GROUPS.map((group) => (
        <section key={group} className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">{group}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {DOC_PAGES.filter((page) => page.group === group).map((page) => (
              <a
                key={page.slug}
                href={`#/${page.slug}`}
                className="flex flex-col gap-1 rounded-xl border border-zinc-200 p-4 transition hover:border-blue-500/50 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 outline-none focus-visible:outline-blue-500"
              >
                <span className="font-semibold">{page.name}</span>
                <span className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {page.description}
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
