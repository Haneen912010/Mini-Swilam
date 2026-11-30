
import { useStockMovements } from "./Logic/useStockMovements";
import styles from "./StockMovements.module.css";
import { useState } from "react";
import MovementModal from "./components/MovementModal";
import { useLanguage } from "../../pages/dashboard/Logic/language-context";
import MovementsFilters from "./components/MovementsFilters";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import type { MovementFormData, StockMovement } from "./Logic/movements.types";
import { formatConfiguredDate } from "../settings/Logic/settings.storage";


function StockMovements() {
 const { items, movements, addMovement, editMovement, deleteMovement } = useStockMovements();
 const [search, setSearch] = useState("");
const [type, setType] = useState<"all" | "in" | "out">("all");
const [dateFrom, setDateFrom] = useState("");
const [dateTo, setDateTo] = useState("");
const [editingMovement, setEditingMovement] = useState<StockMovement | null>(null);
const [movementToDelete, setMovementToDelete] = useState<StockMovement | null>(null);

const filteredMovements = movements.filter((movement) => {
  const item = items.find((i) => i.id === movement.itemId);

  const matchesSearch =
    item?.name.toLowerCase().includes(search.toLowerCase()) ||
    item?.sku.toLowerCase().includes(search.toLowerCase());

  const matchesType = type === "all" || movement.type === type;
  const matchesDateFrom = !dateFrom || movement.date >= dateFrom;
  const matchesDateTo = !dateTo || movement.date <= dateTo;

  return matchesSearch && matchesType && matchesDateFrom && matchesDateTo;
});
const [isModalOpen, setIsModalOpen] = useState(false);
 const { language, direction } = useLanguage();
 const isArabic = language === "ar";
 const openAddModal = () => {
   setEditingMovement(null);
   setIsModalOpen(true);
 };
 const openEditModal = (movement: StockMovement) => {
   setEditingMovement(movement);
   setIsModalOpen(true);
 };
 const closeModal = () => {
   setIsModalOpen(false);
   setEditingMovement(null);
 };
 const submitMovement = (form: MovementFormData) =>
   editingMovement
     ? editMovement(editingMovement.id, form)
     : addMovement(form);
  const totalIn = movements
    .filter((movement) => movement.type === "in")
    .reduce((total, movement) => total + movement.quantity, 0);

  const totalOut = movements
    .filter((movement) => movement.type === "out")
    .reduce((total, movement) => total + movement.quantity, 0);

  const getItemName = (itemId: number) =>
    items.find((item) => item.id === itemId)?.name ??
    (isArabic ? "صنف غير موجود" : "Unknown item");

  const getGradeName = (grade: string | null) => {
    switch (grade) {
      case "first":
        return isArabic ? "الدرجة الأولى" : "First grade";
      case "second":
        return isArabic ? "الدرجة الثانية" : "Second grade";
      case "third":
        return isArabic ? "الدرجة الثالثة" : "Third grade";
      default:
        return "—";
    }
  };

  const formatDate = (date: string) => {
    return formatConfiguredDate(date);
  };

  return (
    <main className={styles.page} dir={direction} lang={language}>
      <header className={styles.header}>
        <div>
          <h1>{isArabic ? "حركات المخزون" : "Stock Movements"}</h1>
          <p>{isArabic
            ? "متابعة وإدارة جميع حركات الوارد والمنصرف"
            : "Track and manage all incoming and outgoing stock movements"}</p>
        </div>
     <button
  type="button"
  className={styles.addButton}
       onClick={openAddModal}
>
  {isArabic ? "+ إضافة حركة" : "+ Add Movement"}
</button>
      </header>

      <section className={styles.summary}>
        <div className={styles.summaryCard}>
          <span>{isArabic ? "إجمالي الحركات" : "Total Movements"}</span>
          <strong>{movements.length}</strong>
        </div>

        <div className={styles.summaryCard}>
          <span>{isArabic ? "إجمالي الوارد" : "Total Incoming"}</span>
          <strong>{totalIn.toLocaleString(isArabic ? "ar-EG" : "en-US")}</strong>
        </div>

        <div className={styles.summaryCard}>
          <span>{isArabic ? "إجمالي المنصرف" : "Total Outgoing"}</span>
          <strong>{totalOut.toLocaleString(isArabic ? "ar-EG" : "en-US")}</strong>
        </div>
      </section>

      <section className={styles.tableSection}>
        <h2>{isArabic ? "سجل الحركات" : "Movement Log"}</h2>

        <MovementsFilters
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
          dateFrom={dateFrom}
          setDateFrom={setDateFrom}
          dateTo={dateTo}
          setDateTo={setDateTo}
        />

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{isArabic ? "الصنف" : "Item"}</th>
                <th>{isArabic ? "نوع الحركة" : "Movement Type"}</th>
                <th>{isArabic ? "درجة الجودة" : "Quality Grade"}</th>
                <th>{isArabic ? "الكمية" : "Quantity"}</th>
                <th>{isArabic ? "التاريخ" : "Date"}</th>
                <th>{isArabic ? "ملاحظات" : "Notes"}</th>
                <th>{isArabic ? "الإجراءات" : "Actions"}</th>
              </tr>
            </thead>

            <tbody>
              {filteredMovements.length === 0 ? (
                <tr>
                  <td colSpan={7} className={styles.empty}>
                    {movements.length === 0
                      ? (isArabic
                        ? "لا توجد حركات مخزون حتى الآن"
                        : "No stock movements yet")
                      : (isArabic
                        ? "لا توجد حركات مطابقة"
                        : "No matching movements")}
                  </td>
                </tr>
              ) : (
                filteredMovements.map((movement) => (
                  <tr key={movement.id}>
                    <td>{getItemName(movement.itemId)}</td>
                    <td>
                      <span
                        className={
                          movement.type === "in"
                            ? styles.inBadge
                            : styles.outBadge
                        }
                      >
                        {movement.type === "in"
                          ? isArabic ? "وارد" : "Incoming"
                          : isArabic ? "منصرف" : "Outgoing"}
                      </span>
                    </td>
                    <td>{getGradeName(movement.grade)}</td>
                    <td>{movement.quantity.toLocaleString(isArabic ? "ar-EG" : "en-US")}</td>
                    <td>{formatDate(movement.date)}</td>
                    <td>{movement.note || "—"}</td>
                    <td>
                      <div className={styles.actions}>
                        <button
                          type="button"
                          className={styles.editButton}
                          onClick={() => openEditModal(movement)}
                        >
                          {isArabic ? "تعديل" : "Edit"}
                        </button>
                        <button
                          type="button"
                          className={styles.deleteButton}
                          onClick={() => setMovementToDelete(movement)}
                        >
                          {isArabic ? "حذف" : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
      {isModalOpen && (
 <MovementModal
  items={items}
  onClose={closeModal}
  onSubmit={submitMovement}
  initialMovement={editingMovement}
/>
)}
      <ConfirmDialog
        isOpen={movementToDelete !== null}
        title={isArabic ? "تأكيد حذف الحركة" : "Confirm movement deletion"}
        message={isArabic
          ? "هل أنت متأكد من حذف هذه الحركة؟ سيُعاد حساب رصيد المخزون."
          : "Delete this movement and recalculate the inventory balance?"}
        cancelLabel={isArabic ? "إلغاء" : "Cancel"}
        confirmLabel={isArabic ? "تأكيد الحذف" : "Delete"}
        onCancel={() => setMovementToDelete(null)}
        onConfirm={() => {
          if (movementToDelete) deleteMovement(movementToDelete.id);
          setMovementToDelete(null);
        }}
      />
    </main>
  );
}

export default StockMovements;
