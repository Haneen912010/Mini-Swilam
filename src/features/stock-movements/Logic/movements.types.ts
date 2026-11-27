
import type { InventoryGrade } from
  "../../inventory/Logic/inventory.types";

export type { StockMovement } from
  "../../inventory/Logic/inventory.types";

export type MovementType = "in" | "out";

export type MovementFilter = "all" | "in" | "out";

export type MovementFormData = {
  itemId: number | "";
  type: MovementType;
  grade: InventoryGrade | "";
  quantity: number | "";
  date: string;
  note: string;
};
