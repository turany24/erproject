import React, { useMemo } from "react";

type Column = {
  accessorKey: string;
  header: string;
  cell?: (info: { row: any; getValue: () => any }) => React.ReactNode;
};

type UseDataGridProps = {
  data: any[];
  columns: Column[];
  onDataChange?: (rows: any[]) => void;
  getRowId?: (row: any) => string;
};

export function useDataGrid({ data, columns, getRowId }: UseDataGridProps) {
  const table = useMemo(() => {
    if (!Array.isArray(data) || !Array.isArray(columns)) return null;

    return (
      <div className="overflow-auto rounded-md border">
        <table className="w-full table-auto">
          <thead className="bg-muted/50 text-left">
            <tr>
              {columns.map((col) => (
                <th key={col.accessorKey} className="px-3 py-2 text-sm font-medium">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const rowId = getRowId ? getRowId(row) : String(row.id ?? Math.random());
              return (
                <tr key={rowId} className="even:bg-muted/10">
                  {columns.map((col) => {
                    const value = row[col.accessorKey as keyof typeof row];
                    const cellContent = col.cell ? col.cell({ row, getValue: () => value }) : String(value ?? "");
                    return (
                      <td key={col.accessorKey} className="px-3 py-2 text-sm">
                        {cellContent}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }, [data, columns, getRowId]);

  // Return a minimal API similar to typical data-grid hooks.
  return {
    table,
    data,
    columns,
    getRowId,
  };
}

export default useDataGrid;

