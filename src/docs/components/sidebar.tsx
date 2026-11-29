import { cn } from '@/lib/core/utils/cn'
import { DOC_GROUPS } from '../doc-page'
import { DOC_PAGES } from '../doc-pages'

type SidebarProps = {
  slug: string
}

export const Sidebar = ({ slug }: SidebarProps) => {
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6 text-sm">
      <a href="#/" className={linkClassName(slug === '')}>
        Overview
      </a>
      {DOC_GROUPS.map((group) => (
        <div key={group} className="flex flex-col gap-1">
          <span className="px-3 pb-1 font-semibold">{group}</span>
          {DOC_PAGES.filter((page) => page.group === group).map((page) => (
            <a
              key={page.slug}
              href={`#/${page.slug}`}
              aria-current={slug === page.slug ? 'page' : undefined}
              className={linkClassName(slug === page.slug)}
            >
              {page.name}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

const linkClassName = (isActive: boolean) =>
  cn(
    'rounded-lg px-3 py-1.5 text-zinc-600 transition dark:text-zinc-400',
    'hover:bg-zinc-100 hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white',
    'outline-none focus-visible:outline-blue-500',
    isActive &&
      'bg-blue-500/10 font-medium text-blue-600 hover:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/10'
  )
