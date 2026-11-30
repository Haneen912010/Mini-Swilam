
import type { InventoryItem } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type LowStockListProps = {
  items: InventoryItem[];
};

function LowStockList({ items }: LowStockListProps) {
  const { t, language } = useLanguage();
  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US"
  );
  const lowStockItems = items.filter(
    (item) =>
      item.status === "low-stock" ||
      item.status === "out-of-stock"
  );

  return (
    <section className={styles.lowStockCard}>
      <div className={styles.sectionHeader}>
        <div>
          <h2>{t("inventoryAlerts")}</h2>
          <p>{t("inventoryAlertsDesc")}</p>
        </div>

        <span className={styles.alertCount}>
          {numberFormatter.format(lowStockItems.length)}
        </span>
      </div>

      {lowStockItems.length > 0 ? (
        <div className={styles.lowStockList}>
          {lowStockItems.map((item) => {
            const totalQuantity =
              item.firstGrade +
              item.secondGrade +
              item.thirdGrade;

            const isOutOfStock =
              item.status === "out-of-stock";

            return (
              <div className={styles.lowStockItem} key={item.id}>
                <div className={styles.lowStockInfo}>
                  <strong>{item.name}</strong>
                  <span>{t("itemCodeLabel")}: {item.sku}</span>
                </div>

                <div className={styles.lowStockQuantity}>
                  <strong>
                    {numberFormatter.format(totalQuantity)}
                  </strong>
                  <span>{item.unit}</span>
                </div>

                <span
                  className={
                    isOutOfStock
                      ? styles.outOfStockBadge
                      : styles.lowStockBadge
                  }
                >
                  {isOutOfStock ? t("outOfStock") : t("lowStock")}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className={styles.emptyState}>
          {t("noRestockItems")}
        </p>
      )}
    </section>
  );
}

export default LowStockList;
