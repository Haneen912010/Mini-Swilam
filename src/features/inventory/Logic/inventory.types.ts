
export type InventoryStatus =
  | "in-stock"
  | "low-stock"
  | "out-of-stock"
  | "discontinued";

export type InventoryGrade =
  | "first"
  | "second"
  | "third";

export type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  category: string;
  firstGrade: number;
  secondGrade: number;
  thirdGrade: number;
  quantity: number;
  reserved: number;
  unit: string;
  unitCost: number;
  minQuantity: number;
  status: InventoryStatus;
  lastUpdated: string;
};

export type StockMovement = {
  id: number;
  itemId: number;
  type: "in" | "out";
  grade: InventoryGrade | null;
  quantity: number;
  date: string;
  note: string;
};

export type InventoryTab =
  | "all"
  | "in-stock"
  | "low-stock"
  | "out-of-stock"
  | "discontinued";
