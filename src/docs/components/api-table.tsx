import type { DocApiTable } from '../doc-page'

type ApiTableProps = {
  table: DocApiTable
}

export const ApiTable = ({ table }: ApiTableProps) => {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold">{table.title}</h3>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="px-4 py-2 font-medium">Type</th>
              <th className="px-4 py-2 font-medium">Default</th>
              <th className="px-4 py-2 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {table.rows.map((row) => (
              <tr key={row.name} className="align-top">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-blue-600 dark:text-blue-400">
                  {row.name}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {row.type}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-500">
                  {row.defaultValue ?? '-'}
                </td>
                <td className="min-w-56 px-4 py-3 text-zinc-600 dark:text-zinc-400">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
