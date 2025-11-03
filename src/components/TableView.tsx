import { Table, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Column {
  name: string;
  type: string;
}

interface TableData {
  name: string;
  columns: Column[];
  rows: Record<string, any>[];
}

interface TableViewProps {
  tableData: TableData;
}

export const TableView = ({ tableData }: TableViewProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRows = tableData.rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Table className="w-5 h-5 text-primary" />
            <h1 className="text-xl font-semibold text-foreground font-mono">{tableData.name}</h1>
          </div>
          <div className="text-sm text-muted-foreground">
            {tableData.rows.length} rows • {tableData.columns.length} columns
          </div>
        </div>
        
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search in table..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </header>

      <div className="flex-1 overflow-auto bg-background">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-table-header z-10">
            <tr>
              {tableData.columns.map((column) => (
                <th
                  key={column.name}
                  className="text-left px-4 py-3 border-b-2 border-table-border font-medium text-sm"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-data-text">{column.name}</span>
                    <span className="text-xs text-muted-foreground font-normal">{column.type}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  "border-b border-table-border hover:bg-muted/50 transition-colors",
                  rowIndex % 2 === 0 ? "bg-card" : "bg-background"
                )}
              >
                {tableData.columns.map((column) => (
                  <td key={column.name} className="px-4 py-3 text-sm font-mono text-data-text">
                    {row[column.name] !== null && row[column.name] !== undefined
                      ? String(row[column.name])
                      : <span className="text-muted-foreground italic">NULL</span>
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredRows.length === 0 && (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            No rows match your search
          </div>
        )}
      </div>
    </div>
  );
};
