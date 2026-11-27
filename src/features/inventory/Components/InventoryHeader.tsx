
import { useState } from "react";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import exportStyles from "./InventoryExport.module.css";

type InventoryHeaderProps = {
  onAddItem: () => void;
  onExportAll: () => void;
  onExportFiltered: () => void;
};

function InventoryHeader({
  onAddItem,
  onExportAll,
  onExportFiltered,
}: InventoryHeaderProps) {
  const { t } = useLanguage();
  const [showExportMenu, setShowExportMenu] = useState(false);

  return (
    <header className={styles.pageHeader}>
      <div>
        <h1>{t("manageInventory")}</h1>
        <p>{t("manageInventoryDesc")}</p>
      </div>

      <div className={styles.headerActions}>
        <div className={exportStyles.exportWrapper}>
          <button
            type="button"
            className={styles.exportButton}
            onClick={() => setShowExportMenu((prev) => !prev)}
            aria-expanded={showExportMenu}
          >
            {t("exportData")}
          </button>

          {showExportMenu && (
          <div className={exportStyles.exportMenu}>
              <button
                type="button"
                onClick={() => {
                  onExportAll();
                  setShowExportMenu(false);
                }}
              >
                تصدير كل المخزون
              </button>

              <button
                type="button"
                onClick={() => {
                  onExportFiltered();
                  setShowExportMenu(false);
                }}
              >
                تصدير النتائج الحالية
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className={styles.addButton}
          onClick={onAddItem}
        >
          <span aria-hidden="true">＋</span>
          {t("addInventoryItem")}
        </button>
      </div>
    </header>
  );
}

export default InventoryHeader;
