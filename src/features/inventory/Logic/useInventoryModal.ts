
import { useState } from "react";
import type { InventoryItem } from "./inventory.types";
import { initialForm } from "./inventory.form";
import type { FormData } from "./inventory.form";

export function useInventoryModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [formError, setFormError] = useState("");

  function openAddModal() {
    setEditingItem(null);
    setFormData(initialForm);
    setFormError("");
    setIsModalOpen(true);
  }

  function handleEditItem(item: InventoryItem) {
    setEditingItem(item);
    setFormData({
      name: item.name,
      sku: item.sku,
      category: item.category,
      firstGrade: String(item.firstGrade),
      secondGrade: String(item.secondGrade),
      thirdGrade: String(item.thirdGrade),
      reserved: String(item.reserved),
      unit: item.unit,
      unitCost: String(item.unitCost),
      minQuantity: String(item.minQuantity),
    });
    setFormError("");
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData(initialForm);
    setFormError("");
  }

  function updateField(field: keyof FormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  return {
    isModalOpen,
    editingItem,
    formData,
    formError,
    setFormError,
    openAddModal,
    handleEditItem,
    closeModal,
    updateField,
  };
}
