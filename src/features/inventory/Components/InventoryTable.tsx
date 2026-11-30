
import type { InventoryItem } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

import type { SummaryFilter } from "../Logic/useInventoryFilters";

type InventoryTableProps = {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: number) => void;
  selectedFilter: SummaryFilter;
};

function InventoryTable({
  items,
  onEdit,
  onDelete,
  selectedFilter,
}: InventoryTableProps) {
  const { t, language } = useLanguage();
  function getStatusLabel(status: InventoryItem["status"]) {
    switch (status) {
      case "in-stock":
        return t("available");
      case "low-stock":
        return t("lowStock");
      case "out-of-stock":
        return t("outOfStock");
      case "discontinued":
        return t("discontinued");
    }
  }

  function getStatusClass(status: InventoryItem["status"]) {
    switch (status) {
      case "in-stock":
        return styles.inStockBadge;
      case "low-stock":
        return styles.lowStockBadge;
      case "out-of-stock":
        return styles.outOfStockBadge;
      case "discontinued":
        return styles.discontinuedBadge;
    }
  }

  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US"
  );

  return (
    <section className={styles.tableCard}>
      <div className={styles.sectionHeader}>
        <div>
          <h2>
  {selectedFilter === "all" && t("inventoryItems")}
  {selectedFilter === "quantities" && t("totalQuantities")}
  {selectedFilter === "value" && t("inventoryValue")}
  {selectedFilter === "restock" && t("restockItems")}
</h2>
          <p>{t("manageInventoryDesc")}</p>
        </div>

        <span className={styles.tableCount}>
          {numberFormatter.format(items.length)} {t("item")}
        </span>
      </div>

      <div className={styles.tableResponsive}>
        <table className={styles.inventoryTable}>
          <thead>
            <tr>
              <th>{t("item")}</th>
              <th>{t("itemCode")}</th>
              <th>{t("category")}</th>
              <th>{t("firstGrade")}</th>
              <th>{t("secondGrade")}</th>
              <th>{t("thirdGrade")}</th>
              <th>{t("total")}</th>
              <th>{t("reserved")}</th>
              <th>{t("status")}</th>
              <th>{t("actions")}</th>
            </tr>
          </thead>

          <tbody>
            {items.length > 0 ? (
              items.map((item) => {
                const totalQuantity =
                  item.firstGrade +
                  item.secondGrade +
                  item.thirdGrade;

                return (
                  <tr key={item.id}>
                    <td className={styles.productName}>
                      {item.name}
                    </td>

                    <td>{item.sku}</td>

                    <td>{item.category}</td>

                    <td>
                      <span className={styles.gradeFirst}>
                        {numberFormatter.format(item.firstGrade)}
                      </span>
                    </td>

                    <td>
                      <span className={styles.gradeSecond}>
                        {numberFormatter.format(item.secondGrade)}
                      </span>
                    </td>

                    <td>
                      <span className={styles.gradeThird}>
                        {numberFormatter.format(item.thirdGrade)}
                      </span>
                    </td>

                    <td className={styles.totalQuantity}>
                      {numberFormatter.format(totalQuantity)}{" "}
                      <small>{item.unit}</small>
                    </td>

                    <td>
                      {numberFormatter.format(item.reserved)}
                    </td>

                    <td>
                      <span className={getStatusClass(item.status)}>
                        {getStatusLabel(item.status)}
                      </span>
                    </td>

                    <td>
                      <div className={styles.tableActions}>
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          aria-label={`${t("edit")} ${item.name}`}
                          title={t("edit")}
                        >
                          ✏️
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          aria-label={`${t("delete")} ${item.name}`}
                          title={t("delete")}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={10} className={styles.emptyTable}>
                  {t("noInventoryMatches")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default InventoryTable;
