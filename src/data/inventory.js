// Static mock data — replace with API calls to FastAPI backend later.
export const inventory = [
  { id: "SKU-1042", name: "Basmati Rice 25kg", category: "Grains", warehouse: "Bay A", stock: 420, capacity: 600, unit: "bags", reorderAt: 150, cost: 1180, price: 1420, status: "Healthy" },
  { id: "SKU-1088", name: "Refined Sunflower Oil 15L", category: "Oils", warehouse: "Bay B", stock: 64, capacity: 400, unit: "tins", reorderAt: 100, cost: 1890, price: 2150, status: "Low" },
  { id: "SKU-1103", name: "Toor Dal 30kg", category: "Pulses", warehouse: "Bay A", stock: 310, capacity: 350, unit: "sacks", reorderAt: 80, cost: 2650, price: 3050, status: "Healthy" },
  { id: "SKU-1157", name: "Detergent Powder 5kg", category: "Household", warehouse: "Bay C", stock: 18, capacity: 300, unit: "cartons", reorderAt: 60, cost: 340, price: 420, status: "Critical" },
  { id: "SKU-1210", name: "Wheat Flour 50kg", category: "Grains", warehouse: "Bay A", stock: 205, capacity: 500, unit: "bags", reorderAt: 120, cost: 1520, price: 1780, status: "Healthy" },
  { id: "SKU-1266", name: "Sugar 50kg", category: "Grains", warehouse: "Bay B", stock: 88, capacity: 250, unit: "bags", reorderAt: 90, cost: 1980, price: 2260, status: "Low" },
  { id: "SKU-1301", name: "Tea Leaves 1kg (Case of 24)", category: "Beverages", warehouse: "Bay C", stock: 132, capacity: 200, unit: "cases", reorderAt: 40, cost: 3120, price: 3640, status: "Healthy" },
  { id: "SKU-1355", name: "Bathing Soap (Case of 72)", category: "Household", warehouse: "Bay C", stock: 6, capacity: 150, unit: "cases", reorderAt: 25, cost: 980, price: 1180, status: "Critical" },
];

export const stockByCategory = [
  { category: "Grains", value: 42 },
  { category: "Pulses", value: 18 },
  { category: "Oils", value: 12 },
  { category: "Household", value: 15 },
  { category: "Beverages", value: 13 },
];
