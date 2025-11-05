export interface Column {
  name: string;
  type: string;
}

export interface TableData {
  name: string;
  columns: Column[];
  rows: Record<string, any>[];
}

export const mockTables: Record<string, TableData> = {
  users: {
    name: "users",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "username", type: "TEXT" },
      { name: "email", type: "TEXT" },
      { name: "created_at", type: "DATETIME" },
      { name: "is_active", type: "BOOLEAN" },
    ],
    rows: [
      { id: 1, username: "john_doe", email: "john@example.com", created_at: "2024-01-15 10:30:00", is_active: true },
      { id: 2, username: "jane_smith", email: "jane@example.com", created_at: "2024-01-18 14:22:00", is_active: true },
      { id: 3, username: "bob_wilson", email: "bob@example.com", created_at: "2024-02-01 09:15:00", is_active: false },
      { id: 4, username: "alice_brown", email: "alice@example.com", created_at: "2024-02-10 16:45:00", is_active: true },
      { id: 5, username: "charlie_davis", email: "charlie@example.com", created_at: "2024-02-15 11:20:00", is_active: true },
    ],
  },
  user_details: {
    name: "user_details",
    columns: [
      { name: "user_id", type: "INTEGER" },
      { name: "phone", type: "TEXT" },
      { name: "address", type: "TEXT" },
      { name: "city", type: "TEXT" },
      { name: "country", type: "TEXT" },
      { name: "last_login", type: "DATETIME" },
      { name: "login_count", type: "INTEGER" },
    ],
    rows: [
      { user_id: 1, phone: "+1-555-0101", address: "123 Main St", city: "New York", country: "USA", last_login: "2024-03-10 08:30:00", login_count: 47 },
      { user_id: 2, phone: "+1-555-0102", address: "456 Oak Ave", city: "Los Angeles", country: "USA", last_login: "2024-03-11 14:22:00", login_count: 32 },
      { user_id: 3, phone: "+1-555-0103", address: "789 Pine Rd", city: "Chicago", country: "USA", last_login: "2024-02-28 16:15:00", login_count: 18 },
      { user_id: 4, phone: "+1-555-0104", address: "321 Elm St", city: "Houston", country: "USA", last_login: "2024-03-12 10:45:00", login_count: 56 },
      { user_id: 5, phone: "+1-555-0105", address: "654 Maple Dr", city: "Phoenix", country: "USA", last_login: "2024-03-11 19:20:00", login_count: 41 },
    ],
  },
  products: {
    name: "products",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "name", type: "TEXT" },
      { name: "price", type: "REAL" },
      { name: "stock", type: "INTEGER" },
      { name: "category", type: "TEXT" },
    ],
    rows: [
      { id: 1, name: "Laptop Pro 15", price: 1299.99, stock: 45, category: "Electronics" },
      { id: 2, name: "Wireless Mouse", price: 29.99, stock: 150, category: "Accessories" },
      { id: 3, name: "USB-C Cable", price: 12.99, stock: 300, category: "Accessories" },
      { id: 4, name: "Monitor 27\"", price: 349.99, stock: 28, category: "Electronics" },
      { id: 5, name: "Keyboard Mechanical", price: 89.99, stock: 67, category: "Accessories" },
      { id: 6, name: "Webcam HD", price: 79.99, stock: 92, category: "Electronics" },
      { id: 7, name: "Desk Lamp LED", price: 34.99, stock: 120, category: "Office" },
    ],
  },
  orders: {
    name: "orders",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "user_id", type: "INTEGER" },
      { name: "product_id", type: "INTEGER" },
      { name: "quantity", type: "INTEGER" },
      { name: "total", type: "REAL" },
      { name: "order_date", type: "DATETIME" },
    ],
    rows: [
      { id: 1, user_id: 1, product_id: 1, quantity: 1, total: 1299.99, order_date: "2024-03-01 10:00:00" },
      { id: 2, user_id: 2, product_id: 2, quantity: 2, total: 59.98, order_date: "2024-03-02 14:30:00" },
      { id: 3, user_id: 1, product_id: 3, quantity: 3, total: 38.97, order_date: "2024-03-03 09:15:00" },
      { id: 4, user_id: 4, product_id: 4, quantity: 1, total: 349.99, order_date: "2024-03-05 16:20:00" },
      { id: 5, user_id: 5, product_id: 5, quantity: 1, total: 89.99, order_date: "2024-03-06 11:45:00" },
      { id: 6, user_id: 2, product_id: 6, quantity: 1, total: 79.99, order_date: "2024-03-07 13:10:00" },
    ],
  },
  categories: {
    name: "categories",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "name", type: "TEXT" },
      { name: "description", type: "TEXT" },
      { name: "item_count", type: "INTEGER" },
    ],
    rows: [
      { id: 1, name: "Electronics", description: "Electronic devices and gadgets", item_count: 3 },
      { id: 2, name: "Accessories", description: "Computer accessories and peripherals", item_count: 3 },
      { id: 3, name: "Office", description: "Office supplies and furniture", item_count: 1 },
    ],
  },
  sales: {
    name: "sales",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "client_name", type: "TEXT" },
    ],
    rows: [
      { id: 1, client_name: "Acme Corporation" },
      { id: 2, client_name: "Tech Solutions Inc" },
      { id: 3, client_name: "Global Enterprises" },
      { id: 4, client_name: "Small Business LLC" },
      { id: 5, client_name: "Startup Ventures" },
    ],
  },
  sales_items: {
    name: "sales_items",
    columns: [
      { name: "id", type: "INTEGER PRIMARY KEY" },
      { name: "sale_id", type: "INTEGER" },
      { name: "product_name", type: "TEXT" },
      { name: "quantity", type: "INTEGER" },
      { name: "unit_price", type: "REAL" },
      { name: "total", type: "REAL" },
    ],
    rows: [
      { id: 1, sale_id: 1, product_name: "Laptop Pro 15", quantity: 10, unit_price: 1299.99, total: 12999.90 },
      { id: 2, sale_id: 1, product_name: "Wireless Mouse", quantity: 15, unit_price: 29.99, total: 449.85 },
      { id: 3, sale_id: 2, product_name: "Monitor 27\"", quantity: 8, unit_price: 349.99, total: 2799.92 },
      { id: 4, sale_id: 2, product_name: "Keyboard Mechanical", quantity: 8, unit_price: 89.99, total: 719.92 },
      { id: 5, sale_id: 3, product_name: "Laptop Pro 15", quantity: 25, unit_price: 1299.99, total: 32499.75 },
      { id: 6, sale_id: 3, product_name: "Webcam HD", quantity: 25, unit_price: 79.99, total: 1999.75 },
      { id: 7, sale_id: 4, product_name: "USB-C Cable", quantity: 50, unit_price: 12.99, total: 649.50 },
      { id: 8, sale_id: 5, product_name: "Desk Lamp LED", quantity: 12, unit_price: 34.99, total: 419.88 },
      { id: 9, sale_id: 5, product_name: "Wireless Mouse", quantity: 12, unit_price: 29.99, total: 359.88 },
    ],
  },
};

export const getTableList = () => {
  return Object.values(mockTables).map(table => ({
    name: table.name,
    rowCount: table.rows.length,
  }));
};

export const getTableData = (tableName: string): TableData | null => {
  return mockTables[tableName] || null;
};

export const getUserDetails = (userId: number): Record<string, any> | null => {
  const userDetails = mockTables.user_details.rows.find(row => row.user_id === userId);
  return userDetails || null;
};

export const getSaleDetails = (saleId: number): Record<string, any>[] => {
  const saleItems = mockTables.sales_items.rows.filter(row => row.sale_id === saleId);
  return saleItems;
};

export const addSale = (clientName: string, products: { product_name: string; quantity: number; unit_price: number }[]): number => {
  const newSaleId = Math.max(...mockTables.sales.rows.map(r => r.id), 0) + 1;
  mockTables.sales.rows.push({
    id: newSaleId,
    client_name: clientName,
  });

  products.forEach(product => {
    const newItemId = Math.max(...mockTables.sales_items.rows.map(r => r.id), 0) + 1;
    mockTables.sales_items.rows.push({
      id: newItemId,
      sale_id: newSaleId,
      product_name: product.product_name,
      quantity: product.quantity,
      unit_price: product.unit_price,
      total: product.quantity * product.unit_price,
    });
  });

  return newSaleId;
};

export const updateSale = (saleId: number, clientName: string, products: { product_name: string; quantity: number; unit_price: number }[]): void => {
  const saleIndex = mockTables.sales.rows.findIndex(r => r.id === saleId);
  if (saleIndex !== -1) {
    mockTables.sales.rows[saleIndex].client_name = clientName;
  }

  mockTables.sales_items.rows = mockTables.sales_items.rows.filter(r => r.sale_id !== saleId);

  products.forEach(product => {
    const newItemId = Math.max(...mockTables.sales_items.rows.map(r => r.id), 0) + 1;
    mockTables.sales_items.rows.push({
      id: newItemId,
      sale_id: saleId,
      product_name: product.product_name,
      quantity: product.quantity,
      unit_price: product.unit_price,
      total: product.quantity * product.unit_price,
    });
  });
};
