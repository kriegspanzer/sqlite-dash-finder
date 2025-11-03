import { Database, Table } from "lucide-react";
import { cn } from "@/lib/utils";

interface TableInfo {
  name: string;
  rowCount: number;
}

interface DatabaseSidebarProps {
  tables: TableInfo[];
  selectedTable: string | null;
  onTableSelect: (tableName: string) => void;
}

export const DatabaseSidebar = ({ tables, selectedTable, onTableSelect }: DatabaseSidebarProps) => {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-1">
          <Database className="w-5 h-5 text-sidebar-primary" />
          <h2 className="font-semibold text-sidebar-foreground">SQLite Database</h2>
        </div>
        <p className="text-xs text-sidebar-foreground/60">Local tables</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {tables.map((table) => (
            <button
              key={table.name}
              onClick={() => onTableSelect(table.name)}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                "hover:bg-sidebar-accent",
                selectedTable === table.name
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground"
              )}
            >
              <Table className="w-4 h-4" />
              <span className="flex-1 text-left font-mono truncate">{table.name}</span>
              <span className="text-xs text-sidebar-foreground/50">{table.rowCount}</span>
            </button>
          ))}
        </div>
      </nav>
      
      <div className="p-3 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
        {tables.length} tables loaded
      </div>
    </aside>
  );
};
