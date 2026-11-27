
import InventoryHeader from "./Components/InventoryHeader";
import InventorySummary from "./Components/InventorySummary";
import InventoryValueChart from "./Components/InventoryValueChart";
import StockStatusChart from "./Components/StockStatusChart";
import LowStockList from "./Components/LowStockList";
import InventoryFilters from "./Components/InventoryFilters";
import InventoryTable from "./Components/InventoryTable";
import InventoryItemModal from "./Components/InventoryItemModal";
import { useInventoryPage } from "./Logic/useInventoryPage";
import styles from "./Inventory.module.css";
import { useState } from "react";
import ConfirmDialog from "../../components/common/ConfirmDialog";

function Inventory() {
  const [itemToDelete, setItemToDelete] =
    useState<number | null>(null);

  const {
    items,
    selectedFilter,
    setSelectedFilter,
    filteredItems,
    activeTab,
    setActiveTab,
    searchTerm,
    setSearchTerm,
    isModalOpen,
    editingItem,
    formData,
    formError,
    updateField,
    openAddModal,
    handleEditItem,
    closeModal,
    handleSubmit,
    handleDeleteItem,
    handleExportAll,
    handleExportFiltered,
  } = useInventoryPage();

  return (
    <main className={styles.inventoryPage}>
     <InventoryHeader
  onAddItem={openAddModal}
  onExportAll={handleExportAll}
  onExportFiltered={handleExportFiltered}
/>

      <InventorySummary
        items={items}
        selectedFilter={selectedFilter}
        onSelectFilter={setSelectedFilter}
      />

      <InventoryFilters
        activeTab={activeTab}
        searchTerm={searchTerm}
        onTabChange={setActiveTab}
        onSearchChange={setSearchTerm}
      />

      <InventoryTable
        items={filteredItems}
        onEdit={handleEditItem}
        onDelete={setItemToDelete}
        selectedFilter={selectedFilter}
      />

      <div className={styles.chartsGrid}>
        <InventoryValueChart items={items} />
        <StockStatusChart items={items} />
      </div>

      <LowStockList items={items} />

      {isModalOpen && (
        <InventoryItemModal
          isEditing={!!editingItem}
          formData={formData}
          formError={formError}
          updateField={updateField}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}

      <ConfirmDialog
  isOpen={itemToDelete !== null}
  title="تأكيد الحذف"
  message="هل أنتِ متأكدة من حذف هذا الصنف؟"
  onConfirm={() => {
    if (itemToDelete === null) return;
    handleDeleteItem(itemToDelete);
    setItemToDelete(null);
  }}
  onCancel={() => setItemToDelete(null)}
/>
    </main>
  );
}

export default Inventory;
