
import { useEffect, useState } from "react";

import type { InventoryItem, StockMovement } from "./inventory.types";

import {
  getInventory,
  saveInventory,
  getStockMovements,
  saveStockMovements,
} from "./inventory.storage";

export function useInventory() {
  // بيانات الأصناف
  const [items, setItems] = useState<InventoryItem[]>(getInventory);

  // حركات المخزون
  const [movements, setMovements] =
    useState<StockMovement[]>(getStockMovements);

  // حفظ الأصناف عند حدوث تغيير
  useEffect(() => {
    saveInventory(items);
  }, [items]);

  // حفظ الحركات عند حدوث تغيير
  useEffect(() => {
    saveStockMovements(movements);
  }, [movements]);

  return {
    items,
    setItems,
    movements,
    setMovements,
  };
}
