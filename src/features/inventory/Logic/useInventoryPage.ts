
import { useState } from "react";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { useInventory } from "./useInventory";
import { useInventoryFilters, type SummaryFilter } from "./useInventoryFilters";
import { useInventoryModal } from "./useInventoryModal";
import { useInventoryActions } from "./useInventoryActions";
import { exportInventoryToExcel } from "./inventory.export";

export function useInventoryPage() {
  const { language } = useLanguage();
  const { items, setItems } = useInventory();

  const [selectedFilter, setSelectedFilter] =
    useState<SummaryFilter>("all");

  const filters = useInventoryFilters(items, selectedFilter);
  const modal = useInventoryModal();

  const actions = useInventoryActions({
    items,
    setItems,
    formData: modal.formData,
    editingItem: modal.editingItem,
    language,
    closeModal: modal.closeModal,
    setFormError: modal.setFormError,
  });

  const handleExportAll = () =>
    exportInventoryToExcel(items, language);

  const handleExportFiltered = () =>
    exportInventoryToExcel(filters.filteredItems, language);

  return {
    items,
    selectedFilter,
    setSelectedFilter,
    ...filters,
    ...modal,
    ...actions,
    handleExportAll,
    handleExportFiltered,
  };
}
