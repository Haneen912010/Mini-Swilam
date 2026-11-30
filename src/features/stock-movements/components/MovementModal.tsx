
import type { InventoryItem, StockMovement } from "../../inventory/Logic/inventory.types";
import type { MovementFormData } from "../Logic/movements.types";
import MovementForm from "./MovementForm";
import styles from "./css/MovementModal.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type Props = {
  items: InventoryItem[];
  onClose: () => void;
  onSubmit: (form: MovementFormData) => string | null;
  initialMovement?: StockMovement | null;
};

function MovementModal({ items, onClose, onSubmit, initialMovement }: Props) {
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";

  return (
    <div className={styles.overlay} onClick={onClose}>
      <section
        className={styles.modal}
        dir={direction}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.modalHeader}>
          <div>
            <h2>{initialMovement
              ? (isArabic ? "تعديل حركة مخزون" : "Edit Stock Movement")
              : (isArabic ? "إضافة حركة مخزون" : "Add Stock Movement")}</h2>
            <p>{isArabic
              ? "تسجيل حركة وارد أو منصرف"
              : "Record an incoming or outgoing movement"}</p>
          </div>
          <button onClick={onClose} type="button">×</button>
        </header>

        <MovementForm
          items={items}
          onClose={onClose}
          onSubmit={onSubmit}
          initialMovement={initialMovement}
        />
      </section>
    </div>
  );
}

export default MovementModal;
