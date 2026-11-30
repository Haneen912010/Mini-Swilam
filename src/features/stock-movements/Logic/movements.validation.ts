
import type { InventoryItem } from "../../inventory/Logic/inventory.types";
import type { MovementFormData } from "./movements.types";

export function validateMovement(
  form: MovementFormData,
  items: InventoryItem[],
  language: string,
  allowNegativeStock = false,
  requireMovementNote = false
): string | null {
  const ar = language === "ar";
  const item = items.find((i) => i.id === form.itemId);

  if (!item) {
    return ar ? "يرجى اختيار صنف صحيح" : "Select a valid item";
  }

  if (!form.grade) {
    return ar ? "يرجى اختيار درجة الجودة" : "Select a grade";
  }

  const quantity = Number(form.quantity);

  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    return ar ? "أدخل كمية صحيحة أكبر من صفر" : "Enter a positive whole quantity";
  }

  if (!form.date || Number.isNaN(Date.parse(form.date))) {
    return ar ? "أدخل تاريخًا صحيحًا" : "Enter a valid date";
  }

  if (requireMovementNote && !form.note.trim()) {
    return ar ? "يرجى كتابة ملاحظات للحركة" : "Movement notes are required";
  }

  const gradeKey =
    form.grade === "first"
      ? "firstGrade"
      : form.grade === "second"
        ? "secondGrade"
        : "thirdGrade";
  const availableStock = Number(item[gradeKey]);

  if (
    form.type === "out" &&
    !allowNegativeStock &&
    (!Number.isFinite(availableStock) ||
      quantity > Math.max(0, availableStock))
  ) {
    return ar
      ? "الكمية المطلوبة أكبر من الرصيد المتاح لهذه الدرجة"
      : "Quantity exceeds available stock for this grade";
  }

  return null;
}
