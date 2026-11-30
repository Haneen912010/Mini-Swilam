
import type {
  InventoryItem,
  InventoryStatus,
} from "./inventory.types";
import type { FormData } from "./inventory.form";

export function buildInventoryItemData(
  formData: FormData,
  editingItem: InventoryItem | null,
  lowStockAlert = 0
): Omit<InventoryItem, "id"> {
  const firstGrade = Number(formData.firstGrade);
  const secondGrade = Number(formData.secondGrade);
  const thirdGrade = Number(formData.thirdGrade);
  const reserved = Number(formData.reserved);
  const unitCost = Number(formData.unitCost);
  const minQuantity = Number(formData.minQuantity);

  const quantity = firstGrade + secondGrade + thirdGrade;

  const status: InventoryStatus =
    editingItem?.status === "discontinued"
      ? "discontinued"
      : quantity === 0
        ? "out-of-stock"
        : quantity <= Math.max(minQuantity, lowStockAlert)
          ? "low-stock"
          : "in-stock";

  return {
    name: formData.name.trim(),
    sku: formData.sku.trim(),
    category: formData.category.trim(),
    firstGrade,
    secondGrade,
    thirdGrade,
    quantity,
    reserved,
    unit: formData.unit.trim(),
    unitCost,
    minQuantity,
    status,
    lastUpdated: new Date().toISOString().slice(0, 10),
  };
}
