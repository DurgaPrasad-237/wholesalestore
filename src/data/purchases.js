export const purchases = [
  { id: "PO-2201", date: "2026-08-28", supplier: "Krishna Rice Mills", items: 3, amount: 214000, status: "Received" },
  { id: "PO-2202", date: "2026-08-27", supplier: "Sunrise Oil Traders", items: 2, amount: 96500, status: "In Transit" },
  { id: "PO-2203", date: "2026-08-25", supplier: "National Detergent Co.", items: 4, amount: 58200, status: "Pending" },
  { id: "PO-2204", date: "2026-08-24", supplier: "Golden Wheat Suppliers", items: 1, amount: 152000, status: "Received" },
  { id: "PO-2205", date: "2026-08-22", supplier: "Coastal Tea Exports", items: 2, amount: 74800, status: "Received" },
  { id: "PO-2206", date: "2026-08-20", supplier: "Prime Soap Works", items: 3, amount: 41300, status: "Cancelled" },
];

export const suppliers = [
  { name: "Krishna Rice Mills", category: "Grains", leadTimeDays: 4, reliability: 96 },
  { name: "Sunrise Oil Traders", category: "Oils", leadTimeDays: 6, reliability: 88 },
  { name: "National Detergent Co.", category: "Household", leadTimeDays: 9, reliability: 74 },
  { name: "Golden Wheat Suppliers", category: "Grains", leadTimeDays: 3, reliability: 98 },
];
