import type { InventoryItem } from "../../inventory/Logic/inventory.types";
import type { StockRequest } from "./stockRequests.types";

export function restoreDeliveredQuantity(
  currentItems: InventoryItem[],
  request: StockRequest
): InventoryItem[] {
  if (request.status !== "issued" || !request.itemId) {
    return currentItems;
  }

  return currentItems.map((item) => {
    if (item.id !== request.itemId) return item;

    const updatedItem =
      request.grade === "first"
        ? { ...item, firstGrade: item.firstGrade + request.quantity }
        : request.grade === "second"
          ? { ...item, secondGrade: item.secondGrade + request.quantity }
          : request.grade === "third"
            ? { ...item, thirdGrade: item.thirdGrade + request.quantity }
            : { ...item, firstGrade: item.firstGrade + request.quantity };

    const quantity =
      updatedItem.firstGrade +
      updatedItem.secondGrade +
      updatedItem.thirdGrade;

    return {
      ...updatedItem,
      quantity,
      status:
        item.status === "discontinued"
          ? "discontinued"
          : quantity === 0
            ? "out-of-stock"
            : quantity <= item.minQuantity
              ? "low-stock"
              : "in-stock",
      lastUpdated: new Date().toISOString().split("T")[0],
    };
  });
}

export function deductDeliveredQuantity(
  currentItems: InventoryItem[],
  request: Omit<StockRequest, "id">,
  ar: boolean
): string | null {
  if (request.status !== "issued" || !request.itemId) return null;

  const item = currentItems.find((item) => item.id === request.itemId);

  if (!item) {
    return ar ? "الصنف غير موجود في المخزون" : "Item not found in inventory";
  }

  if (request.quantity > Math.max(0, item.quantity)) {
    return ar
      ? "الكمية المطلوبة أكبر من الكمية المتاحة"
      : "Requested quantity exceeds available stock";
  }

  return null;
}

export function subtractRequestQuantity(
  currentItems: InventoryItem[],
  request: Omit<StockRequest, "id">
): InventoryItem[] {
  if (request.status !== "issued" || !request.itemId) {
    return currentItems;
  }

  return currentItems.map((item) => {
    if (item.id !== request.itemId) return item;

    let remaining = request.quantity;

    const deductedFromFirst = Math.min(item.firstGrade, remaining);
    const firstGrade = item.firstGrade - deductedFromFirst;
    remaining -= deductedFromFirst;

    const deductedFromSecond = Math.min(item.secondGrade, remaining);
    const secondGrade = item.secondGrade - deductedFromSecond;
    remaining -= deductedFromSecond;

    const thirdGrade = Math.max(0, item.thirdGrade - remaining);

    const quantity = firstGrade + secondGrade + thirdGrade;

    return {
      ...item,
      firstGrade,
      secondGrade,
      thirdGrade,
      quantity,
      status:
        item.status === "discontinued"
          ? "discontinued"
          : quantity === 0
            ? "out-of-stock"
            : quantity <= item.minQuantity
              ? "low-stock"
              : "in-stock",
      lastUpdated: new Date().toISOString().split("T")[0],
    };
  });
}