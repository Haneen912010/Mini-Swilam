
import { useInventory } from "../../inventory/Logic/useInventory";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { validateMovement } from "./movements.validation";
import type { MovementFormData } from "./movements.types";

import type {
  InventoryItem,
  StockMovement,
  InventoryGrade,
} from "../../inventory/Logic/inventory.types";
import { getSettings } from "../../settings/Logic/settings.storage";

function getGradeQuantity(
  item: InventoryItem,
  grade: InventoryGrade
): number {
  switch (grade) {
    case "first":
      return item.firstGrade;
    case "second":
      return item.secondGrade;
    case "third":
      return item.thirdGrade;
  }
}

export function applyMovementEffect(
  item: InventoryItem,
  movement: StockMovement,
  direction: 1 | -1
): InventoryItem {
  if (!movement.grade) return item;

  const amount =
    (movement.type === "in" ? movement.quantity : -movement.quantity) *
    direction;

  const newGradeQuantity =
    getGradeQuantity(item, movement.grade) + amount;

  const updatedGrades = {
    firstGrade: item.firstGrade,
    secondGrade: item.secondGrade,
    thirdGrade: item.thirdGrade,
  };

  if (movement.grade === "first") {
    updatedGrades.firstGrade = newGradeQuantity;
  } else if (movement.grade === "second") {
    updatedGrades.secondGrade = newGradeQuantity;
  } else {
    updatedGrades.thirdGrade = newGradeQuantity;
  }

  const quantity =
    updatedGrades.firstGrade +
    updatedGrades.secondGrade +
    updatedGrades.thirdGrade;

  const status =
    item.status === "discontinued"
      ? "discontinued"
      : quantity === 0
        ? "out-of-stock"
        : quantity <= item.minQuantity
          ? "low-stock"
          : "in-stock";

  return {
    ...item,
    ...updatedGrades,
    quantity,
    status,
    lastUpdated: new Date().toISOString().slice(0, 10),
  };
}

export function useStockMovements() {
  const { items, setItems, movements, setMovements } = useInventory();
  const { language } = useLanguage();

  function addMovement(form: MovementFormData): string | null {
    const settings = getSettings();
    const error = validateMovement(
      form,
      items,
      language,
      settings.allowNegativeStock,
      settings.requireMovementNote
    );

    if (error) return error;

    const movement: StockMovement = {
      id: Date.now(),
      itemId: Number(form.itemId),
      type: form.type,
      grade: form.grade as InventoryGrade,
      quantity: Number(form.quantity),
      date: form.date,
      note: form.note.trim(),
    };

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === movement.itemId
          ? applyMovementEffect(item, movement, 1)
          : item
      )
    );

    setMovements((current) => [movement, ...current]);

    return null;
  }

  function editMovement(
    movementId: number,
    form: MovementFormData
  ): string | null {
    const oldMovement = movements.find((movement) => movement.id === movementId);
    if (!oldMovement) {
      return language === "ar" ? "الحركة غير موجودة" : "Movement not found";
    }

    const adjustedItems = items.map((item) =>
      item.id === oldMovement.itemId
        ? applyMovementEffect(item, oldMovement, -1)
        : item
    );

    const settings = getSettings();
    if (!settings.allowEditMovements) {
      return language === "ar"
        ? "تعديل حركات المخزون غير مسموح به من الإعدادات"
        : "Editing stock movements is disabled in settings";
    }
    const error = validateMovement(
      form,
      adjustedItems,
      language,
      settings.allowNegativeStock,
      settings.requireMovementNote
    );
    if (error) return error;

    const updatedMovement: StockMovement = {
      id: oldMovement.id,
      itemId: Number(form.itemId),
      type: form.type,
      grade: form.grade as InventoryGrade,
      quantity: Number(form.quantity),
      date: form.date,
      note: form.note.trim(),
    };

    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id === oldMovement.itemId) {
          let updatedItem = applyMovementEffect(item, oldMovement, -1);
          if (oldMovement.itemId === updatedMovement.itemId) {
            updatedItem = applyMovementEffect(updatedItem, updatedMovement, 1);
          }
          return updatedItem;
        }

        if (item.id === updatedMovement.itemId) {
          return applyMovementEffect(item, updatedMovement, 1);
        }

        return item;
      })
    );

    setMovements((current) =>
      current.map((movement) =>
        movement.id === movementId ? updatedMovement : movement
      )
    );

    return null;
  }

  function deleteMovement(movementId: number): void {
    if (!getSettings().allowEditMovements) return;
    const movement = movements.find((item) => item.id === movementId);
    if (!movement) return;

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === movement.itemId
          ? applyMovementEffect(item, movement, -1)
          : item
      )
    );
    setMovements((current) =>
      current.filter((item) => item.id !== movementId)
    );
  }

  return {
    items,
    movements,
    addMovement,
    editMovement,
    deleteMovement,
  };
}
