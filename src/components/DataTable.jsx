// Generic table shell — pages pass columns + rows, keeping page files declarative.
export default function DataTable({ columns, rows, rowKey }) {
  return (
    <div className="bg-white border border-paper-line rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-paper-line">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="text-left font-medium text-[0.7rem] uppercase tracking-[0.08em] text-ink-600 px-5 py-3.5 whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[rowKey]} className="border-b border-paper-line last:border-0 hover:bg-paper-dim/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 align-middle whitespace-nowrap text-ink-900">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
