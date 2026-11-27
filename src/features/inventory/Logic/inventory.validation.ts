
import type { InventoryItem } from "./inventory.types";
import type { FormData } from "./inventory.form";

type ValidationParams = {
  formData: FormData;
  items: InventoryItem[];
  editingItemId: number | null;
  language: string;
};

export function validateInventoryForm({
  formData,
  items,
  editingItemId,
  language,
}: ValidationParams): string {
  const name = formData.name.trim();
  const sku = formData.sku.trim();
  const category = formData.category.trim();

  const numbers = [
    Number(formData.firstGrade),
    Number(formData.secondGrade),
    Number(formData.thirdGrade),
    Number(formData.reserved),
    Number(formData.unitCost),
    Number(formData.minQuantity),
  ];

  const quantities = numbers.filter((_, index) => index !== 4);

  if (!name || !sku || !category || !formData.unit.trim()) {
    return language === "ar"
      ? "يرجى استكمال جميع البيانات المطلوبة."
      : "Please complete all required fields.";
  }

  if (numbers.some((value) => !Number.isFinite(value) || value < 0)) {
    return language === "ar"
      ? "يرجى إدخال أرقام صحيحة وغير سالبة."
      : "Please enter valid non-negative numbers.";
  }

  if (quantities.some((value) => !Number.isInteger(value))) {
    return language === "ar"
      ? "الكميات يجب أن تكون أرقامًا صحيحة بدون كسور."
      : "Quantities must be whole numbers.";
  }

  const duplicateSku = items.some(
    (item) =>
      item.sku.toLowerCase() === sku.toLowerCase() &&
      item.id !== editingItemId
  );

  if (duplicateSku) {
    return language === "ar"
      ? "كود الصنف مستخدم بالفعل، يرجى اختيار كود آخر."
      : "This item code is already used.";
  }

  const quantity = numbers[0] + numbers[1] + numbers[2];

  if (numbers[3] > quantity) {
    return language === "ar"
      ? "الكمية المحجوزة لا يمكن أن تتجاوز إجمالي المخزون."
      : "Reserved quantity cannot exceed total stock.";
  }

  return "";
}
