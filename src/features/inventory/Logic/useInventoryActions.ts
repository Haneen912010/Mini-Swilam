
import type { FormEvent, Dispatch, SetStateAction } from "react";
import type { InventoryItem } from "./inventory.types";
import type { FormData } from "./inventory.form";
import { validateInventoryForm } from "./inventory.validation";
import { buildInventoryItemData } from "./inventory.helpers";
import { getSettings } from "../../settings/Logic/settings.storage";

type Params = {
  items: InventoryItem[];
  setItems: Dispatch<SetStateAction<InventoryItem[]>>;
  formData: FormData;
  editingItem: InventoryItem | null;
  language: string;
  closeModal: () => void;
  setFormError: (error: string) => void;
};

export function useInventoryActions(params: Params) {
  const {
    items, setItems, formData, editingItem,
    language, closeModal, setFormError,
  } = params;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const error = validateInventoryForm({
      formData,
      items,
      editingItemId: editingItem?.id ?? null,
      language,
    });

    if (error) {
      setFormError(error);
      return;
    }

    const itemData = buildInventoryItemData(
      formData,
      editingItem,
      getSettings().minStockAlert
    );

    if (editingItem) {
      setItems((current) =>
        current.map((item) =>
          item.id === editingItem.id ? { ...item, ...itemData } : item
        )
      );
    } else {
      const newItem: InventoryItem = {
        id: Math.max(0, ...items.map((item) => item.id)) + 1,
        ...itemData,
      };
      setItems((current) => [...current, newItem]);
    }

    closeModal();
  }
function handleDeleteItem(id: number) {
  setItems((current) =>
    current.filter((item) => item.id !== id)
  );
}

  return { handleSubmit, handleDeleteItem };
}
