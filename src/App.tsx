import { ThemeSwitcher } from './components/theme/theme-switcher'
import { DocPageView } from './docs/components/doc-page-view'
import { Home } from './docs/components/home'
import { Sidebar } from './docs/components/sidebar'
import { DOC_PAGES } from './docs/doc-pages'
import { useHashSlug } from './docs/use-hash-slug'

export const App = () => {
  const slug = useHashSlug()
  const page = DOC_PAGES.find((item) => item.slug === slug)

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <a href="#/" className="font-bold tracking-tight">
            secret-lib
          </a>
          <div className="flex items-center gap-1">
            <a
              href="https://www.npmjs.com/package/secret-lib"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-1.5 text-sm text-zinc-500 transition hover:text-black dark:hover:text-white"
            >
              npm
            </a>
            <a
              href="https://github.com/matheusboeira/secret-lib"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-1.5 text-sm text-zinc-500 transition hover:text-black dark:hover:text-white"
            >
              GitHub
            </a>
            <ThemeSwitcher />
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl gap-10 px-4">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:block">
          <Sidebar slug={slug} />
        </aside>
        <main className="min-w-0 max-w-3xl flex-1 py-10">
          <details className="mb-8 rounded-xl border border-zinc-200 p-3 md:hidden dark:border-zinc-800">
            <summary className="cursor-pointer text-sm font-medium">
              Menu
            </summary>
            <div className="pt-4">
              <Sidebar slug={slug} />
            </div>
          </details>
          {page ? <DocPageView page={page} /> : <Home />}
        </main>
      </div>
    </div>
  )
}
