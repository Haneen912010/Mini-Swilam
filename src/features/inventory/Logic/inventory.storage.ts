
import type { InventoryItem, StockMovement } from "./inventory.types";

import {
  initialInventory,
  initialStockMovements,
} from "./inventory.data";

const INVENTORY_KEY = "inventoryItems";
const MOVEMENTS_KEY = "stockMovements";

// ترجمة الأصناف التجريبية القديمة فقط باستخدام كود الصنف
const legacyProductTranslations: Record<
  string,
  { name: string; category: string }
> = {
  "WM-1001": {
    name: "فأرة لاسلكية",
    category: "إلكترونيات",
  },
  "MK-2002": {
    name: "لوحة مفاتيح ميكانيكية",
    category: "إلكترونيات",
  },
  "UC-3003": {
    name: "كابل يو إس بي سي",
    category: "إكسسوارات",
  },
  "MON-4004": {
    name: "شاشة 27 بوصة",
    category: "إلكترونيات",
  },
  "OC-5005": {
    name: "كرسي مكتبي",
    category: "أثاث مكتبي",
  },
};

// ترقية بيانات الأصناف القديمة وإضافة درجات الجودة
function normalizeInventoryItem(item: InventoryItem): InventoryItem {
  const translation = legacyProductTranslations[item.sku];

  const firstGrade = Number.isFinite(item.firstGrade)
    ? item.firstGrade
    : item.quantity;

  const secondGrade = Number.isFinite(item.secondGrade)
    ? item.secondGrade
    : 0;

  const thirdGrade = Number.isFinite(item.thirdGrade)
    ? item.thirdGrade
    : 0;

  return {
    ...item,

    // ترجمة الأصناف التجريبية المعروفة فقط
    name: translation?.name ?? item.name,
    category: translation?.category ?? item.category,

    firstGrade,
    secondGrade,
    thirdGrade,

    // الإجمالي يساوي مجموع درجات الجودة
    quantity: firstGrade + secondGrade + thirdGrade,
  };
}

// استرجاع الأصناف
export function getInventory(): InventoryItem[] {
  try {
    const savedInventory = localStorage.getItem(INVENTORY_KEY);

    if (savedInventory !== null) {
      const parsedInventory: unknown = JSON.parse(savedInventory);

      if (Array.isArray(parsedInventory) && parsedInventory.length > 0) {
        return (parsedInventory as InventoryItem[]).map(
          normalizeInventoryItem
        );
      }
    }
  } catch {
    localStorage.removeItem(INVENTORY_KEY);
  }

  return initialInventory;
}

// حفظ الأصناف
export function saveInventory(items: InventoryItem[]): void {
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(items));
}

// استرجاع حركات المخزون
export function getStockMovements(): StockMovement[] {
  try {
    const savedMovements = localStorage.getItem(MOVEMENTS_KEY);

    if (savedMovements !== null) {
      const parsedMovements: unknown = JSON.parse(savedMovements);

      if (Array.isArray(parsedMovements)) {
        return parsedMovements as StockMovement[];
      }
    }
  } catch {
    localStorage.removeItem(MOVEMENTS_KEY);
  }

  return initialStockMovements;
}

// حفظ حركات المخزون
export function saveStockMovements(
  movements: StockMovement[]
): void {
  localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(movements));
}
