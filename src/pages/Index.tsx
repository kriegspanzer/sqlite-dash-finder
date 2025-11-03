import { useState } from "react";
import { DatabaseSidebar } from "@/components/DatabaseSidebar";
import { TableView } from "@/components/TableView";
import { getTableList, getTableData } from "@/data/mockDatabase";
import { AlertCircle } from "lucide-react";

const Index = () => {
  const tables = getTableList();
  const [selectedTable, setSelectedTable] = useState<string>(tables[0]?.name || "");
  const tableData = selectedTable ? getTableData(selectedTable) : null;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DatabaseSidebar
        tables={tables}
        selectedTable={selectedTable}
        onTableSelect={setSelectedTable}
      />
      
      {tableData ? (
        <TableView tableData={tableData} />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Select a table from the sidebar to view its data</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
