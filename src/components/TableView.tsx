import { Table, Search, ChevronDown, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getUserDetails, getSaleDetails } from "@/data/mockDatabase";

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
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const isUsersTable = tableData.name === "users";
  const isSalesTable = tableData.name === "sales";
  const isExpandableTable = isUsersTable || isSalesTable;

  const filteredRows = tableData.rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleRowClick = (rowIndex: number, rowId: number) => {
    if (!isExpandableTable) return;
    setExpandedRow(expandedRow === rowIndex ? null : rowIndex);
  };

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
              {isExpandableTable && (
                <th className="w-8 px-4 py-3 border-b-2 border-table-border"></th>
              )}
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
            {filteredRows.map((row, rowIndex) => {
              const isExpanded = expandedRow === rowIndex;
              const userDetails = isUsersTable && isExpanded ? getUserDetails(row.id) : null;
              const saleItems = isSalesTable && isExpanded ? getSaleDetails(row.id) : [];
              
              return (
                <>
                  <tr
                    key={rowIndex}
                    onClick={() => handleRowClick(rowIndex, row.id)}
                    className={cn(
                      "border-b border-table-border transition-colors",
                      rowIndex % 2 === 0 ? "bg-card" : "bg-background",
                      isExpandableTable && "cursor-pointer hover:bg-primary/10"
                    )}
                  >
                    {isExpandableTable && (
                      <td className="px-4 py-3 w-8">
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-primary" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </td>
                    )}
                    {tableData.columns.map((column) => (
                      <td key={column.name} className="px-4 py-3 text-sm font-mono text-data-text">
                        {row[column.name] !== null && row[column.name] !== undefined
                          ? String(row[column.name])
                          : <span className="text-muted-foreground italic">NULL</span>
                        }
                      </td>
                    ))}
                  </tr>
                  {isExpanded && userDetails && (
                    <tr key={`${rowIndex}-details`}>
                      <td colSpan={tableData.columns.length + 1} className="bg-muted/30 p-0">
                        <div className="p-6 border-l-4 border-primary">
                          <h3 className="text-sm font-semibold mb-4 text-foreground flex items-center gap-2">
                            <Table className="w-4 h-4 text-primary" />
                            User Details for {row.username}
                          </h3>
                          <div className="bg-card rounded-lg border border-border overflow-hidden">
                            <table className="w-full">
                              <thead className="bg-table-header">
                                <tr>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Field</th>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Value</th>
                                </tr>
                              </thead>
                              <tbody>
                                {Object.entries(userDetails)
                                  .filter(([key]) => key !== 'user_id')
                                  .map(([key, value], idx) => (
                                    <tr key={key} className={cn(
                                      "border-t border-table-border",
                                      idx % 2 === 0 ? "bg-card" : "bg-background"
                                    )}>
                                      <td className="px-4 py-2 text-sm font-medium text-foreground capitalize">
                                        {key.replace(/_/g, ' ')}
                                      </td>
                                      <td className="px-4 py-2 text-sm font-mono text-data-text">
                                        {value !== null ? String(value) : <span className="text-muted-foreground italic">NULL</span>}
                                      </td>
                                    </tr>
                                  ))
                                }
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                  {isExpanded && saleItems.length > 0 && (
                    <tr key={`${rowIndex}-details`}>
                      <td colSpan={tableData.columns.length + 1} className="bg-muted/30 p-0">
                        <div className="p-6 border-l-4 border-primary">
                          <h3 className="text-sm font-semibold mb-4 text-foreground flex items-center gap-2">
                            <Table className="w-4 h-4 text-primary" />
                            Products Purchased by {row.client_name}
                          </h3>
                          <div className="bg-card rounded-lg border border-border overflow-hidden">
                            <table className="w-full">
                              <thead className="bg-table-header">
                                <tr>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Product Name</th>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Quantity</th>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Unit Price</th>
                                  <th className="text-left px-4 py-2 text-xs font-medium text-muted-foreground">Total</th>
                                </tr>
                              </thead>
                              <tbody>
                                {saleItems.map((item, idx) => (
                                  <tr key={idx} className={cn(
                                    "border-t border-table-border",
                                    idx % 2 === 0 ? "bg-card" : "bg-background"
                                  )}>
                                    <td className="px-4 py-2 text-sm font-mono text-data-text">{item.product_name}</td>
                                    <td className="px-4 py-2 text-sm font-mono text-data-text">{item.quantity}</td>
                                    <td className="px-4 py-2 text-sm font-mono text-data-text">${item.unit_price.toFixed(2)}</td>
                                    <td className="px-4 py-2 text-sm font-mono text-data-text">${item.total.toFixed(2)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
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
