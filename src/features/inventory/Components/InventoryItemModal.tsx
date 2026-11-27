
import type { FormEvent } from "react";
import type { FormData } from "../Logic/inventory.form";
import InventoryModalFields from "./InventoryModalFields";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import styles from "../Inventory.module.css";

type Props = {
  isEditing: boolean;
  formData: FormData;
  formError: string;
  updateField: (field: keyof FormData, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

function InventoryItemModal({
  isEditing,
  formData,
  formError,
  updateField,
  onSubmit,
  onClose,
}: Props) {
  const { t, language } = useLanguage();

  return (
    <div
      className={styles.modalOverlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inventory-modal-title"
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
          <div>
            <h2 id="inventory-modal-title" style={{ margin: 0, fontSize: "21px" }}>
              {isEditing
                ? language === "ar" ? "تعديل بيانات الصنف" : "Edit Item"
                : t("addInventoryItem")}
            </h2>
            <p style={{ color: "#64748b", fontSize: "13px" }}>
              {language === "ar"
                ? "أدخل بيانات الصنف وكميات درجات الجودة"
                : "Enter item details and quality-grade quantities"}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label={t("close")}>
            ×
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <InventoryModalFields
            formData={formData}
            updateField={updateField}
          />

          {formError && (
            <p role="alert" style={{ color: "#dc2626" }}>
              {formError}
            </p>
          )}

          <div className={styles.modalActions}>
            <button type="submit">
              {isEditing ? t("saveChanges") : t("addInventoryItem")}
            </button>
            <button type="button" onClick={onClose}>
              {t("close")}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default InventoryItemModal;
