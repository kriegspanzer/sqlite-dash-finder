import { Table, Search, ChevronDown, ChevronRight, Plus, Trash2, Pencil } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getUserDetails, getSaleDetails, addSale, updateSale } from "@/data/mockDatabase";
import { toast } from "@/hooks/use-toast";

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
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
  const [clientName, setClientName] = useState("");
  const [products, setProducts] = useState<{ product_name: string; quantity: string; unit_price: string }[]>([
    { product_name: "", quantity: "", unit_price: "" }
  ]);
  const [, setRefresh] = useState(0);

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

  const handleAddProduct = () => {
    setProducts([...products, { product_name: "", quantity: "", unit_price: "" }]);
  };

  const handleRemoveProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleProductChange = (index: number, field: string, value: string) => {
    const newProducts = [...products];
    newProducts[index] = { ...newProducts[index], [field]: value };
    setProducts(newProducts);
  };

  const handleEditSale = (saleId: number, saleClientName: string) => {
    const saleItems = getSaleDetails(saleId);
    setEditingSaleId(saleId);
    setClientName(saleClientName);
    setProducts(saleItems.map(item => ({
      product_name: item.product_name,
      quantity: item.quantity.toString(),
      unit_price: item.unit_price.toString(),
    })));
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!clientName.trim()) {
      toast({ title: "Error", description: "Client name is required", variant: "destructive" });
      return;
    }

    const validProducts = products.filter(p => p.product_name.trim() && p.quantity && p.unit_price);
    if (validProducts.length === 0) {
      toast({ title: "Error", description: "At least one product is required", variant: "destructive" });
      return;
    }

    const productsToAdd = validProducts.map(p => ({
      product_name: p.product_name,
      quantity: parseInt(p.quantity),
      unit_price: parseFloat(p.unit_price),
    }));

    if (editingSaleId) {
      updateSale(editingSaleId, clientName, productsToAdd);
      toast({ title: "Success", description: "Sale updated successfully" });
    } else {
      addSale(clientName, productsToAdd);
      toast({ title: "Success", description: "Sale added successfully" });
    }
    
    setClientName("");
    setProducts([{ product_name: "", quantity: "", unit_price: "" }]);
    setEditingSaleId(null);
    setIsDialogOpen(false);
    setRefresh(prev => prev + 1);
  };

  const handleDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setClientName("");
      setProducts([{ product_name: "", quantity: "", unit_price: "" }]);
      setEditingSaleId(null);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Table className="w-5 h-5 text-primary" />
            <h1 className="text-xl font-semibold text-foreground font-mono">{tableData.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              {tableData.rows.length} rows • {tableData.columns.length} columns
            </div>
            {isSalesTable && (
              <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Sale
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingSaleId ? "Edit Sale" : "Add New Sale"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="clientName">Client Name</Label>
                      <Input
                        id="clientName"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Enter client name"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Products</Label>
                        <Button type="button" variant="outline" size="sm" onClick={handleAddProduct}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add Product
                        </Button>
                      </div>
                      
                      {products.map((product, index) => (
                        <div key={index} className="flex gap-2 items-end">
                          <div className="flex-1 space-y-1">
                            <Label htmlFor={`product-${index}`}>Product Name</Label>
                            <Input
                              id={`product-${index}`}
                              value={product.product_name}
                              onChange={(e) => handleProductChange(index, "product_name", e.target.value)}
                              placeholder="Product name"
                            />
                          </div>
                          <div className="w-24 space-y-1">
                            <Label htmlFor={`quantity-${index}`}>Quantity</Label>
                            <Input
                              id={`quantity-${index}`}
                              type="number"
                              value={product.quantity}
                              onChange={(e) => handleProductChange(index, "quantity", e.target.value)}
                              placeholder="Qty"
                            />
                          </div>
                          <div className="w-28 space-y-1">
                            <Label htmlFor={`price-${index}`}>Unit Price</Label>
                            <Input
                              id={`price-${index}`}
                              type="number"
                              step="0.01"
                              value={product.unit_price}
                              onChange={(e) => handleProductChange(index, "unit_price", e.target.value)}
                              placeholder="Price"
                            />
                          </div>
                          {products.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveProduct(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex justify-end gap-2 pt-4">
                      <Button variant="outline" onClick={() => handleDialogClose(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleSubmit}>
                        {editingSaleId ? "Update Sale" : "Add Sale"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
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
              {isSalesTable && (
                <th className="w-16 px-4 py-3 border-b-2 border-table-border"></th>
              )}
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
                    className={cn(
                      "border-b border-table-border transition-colors",
                      rowIndex % 2 === 0 ? "bg-card" : "bg-background",
                      isExpandableTable && "hover:bg-primary/10"
                    )}
                  >
                    {isExpandableTable && (
                      <td 
                        className="px-4 py-3 w-8 cursor-pointer"
                        onClick={() => handleRowClick(rowIndex, row.id)}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-primary" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </td>
                    )}
                    {tableData.columns.map((column) => (
                      <td 
                        key={column.name} 
                        className="px-4 py-3 text-sm font-mono text-data-text cursor-pointer"
                        onClick={() => handleRowClick(rowIndex, row.id)}
                      >
                        {row[column.name] !== null && row[column.name] !== undefined
                          ? String(row[column.name])
                          : <span className="text-muted-foreground italic">NULL</span>
                        }
                      </td>
                    ))}
                    {isSalesTable && (
                      <td className="px-4 py-3 w-16">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditSale(row.id, row.client_name);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </td>
                    )}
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
