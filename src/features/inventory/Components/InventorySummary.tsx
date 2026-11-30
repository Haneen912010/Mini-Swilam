
import type { KeyboardEvent } from "react";
import type { InventoryItem } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { getSettings } from "../../settings/Logic/settings.storage";

export type InventorySummaryFilter =
  | "all"
  | "quantities"
  | "value"
  | "restock";

type InventorySummaryProps = {
  items: InventoryItem[];
  selectedFilter: InventorySummaryFilter;
  onSelectFilter: (filter: InventorySummaryFilter) => void;
};

function InventorySummary({
  items,
  selectedFilter,
  onSelectFilter,
}: InventorySummaryProps) {
  const { t, language } = useLanguage();
  const settings = getSettings();
  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US"
  );
  const currencyFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US",
    {
      style: "currency",
      currency: settings.currency,
      maximumFractionDigits: 0,
    }
  );

  const totalItems = items.length;

  const totalQuantity = items.reduce(
    (total, item) =>
      total +
      item.firstGrade +
      item.secondGrade +
      item.thirdGrade,
    0
  );

  const totalValue = items.reduce((total, item) => {
    const quantity =
      item.firstGrade +
      item.secondGrade +
      item.thirdGrade;

    return total + quantity * item.unitCost;
  }, 0);

  const lowStockItems = items.filter(
    (item) => item.status === "low-stock"
  ).length;

  const outOfStockItems = items.filter(
    (item) => item.status === "out-of-stock"
  ).length;

  const summaryCards: {
    id: InventorySummaryFilter;
    title: string;
    value: string;
    description: string;
    icon: string;
  }[] = [
    {
      id: "all",
      title: t("totalItems"),
      value: numberFormatter.format(totalItems),
      description: t("registeredItems"),
      icon: "📦",
    },
    {
      id: "quantities",
      title: t("totalQuantities"),
      value: numberFormatter.format(totalQuantity),
      description: `${t("firstGrade")} / ${t("secondGrade")} / ${t("thirdGrade")}`,
      icon: "📊",
    },
    {
      id: "value",
      title: t("inventoryValue"),
      value: currencyFormatter.format(totalValue),
      description: t("totalInventoryValueDesc"),
      icon: "💰",
    },
    {
      id: "restock",
      title: t("restockItems"),
      value: numberFormatter.format(
        lowStockItems + outOfStockItems
      ),
      description: `${numberFormatter.format(lowStockItems)} ${t("lowStock")} · ${numberFormatter.format(outOfStockItems)} ${t("outOfStock")}`,
      icon: "⚠️",
    },
  ];

  function handleKeyDown(
    event: KeyboardEvent<HTMLElement>,
    filter: InventorySummaryFilter
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectFilter(filter);
    }
  }

  return (
    <section className={styles.summaryGrid}>
      {summaryCards.map((card) => (
        <article
          key={card.id}
          className={styles.summaryCard}
          role="button"
          tabIndex={0}
          aria-pressed={selectedFilter === card.id}
          onClick={() => onSelectFilter(card.id)}
          onKeyDown={(event) => handleKeyDown(event, card.id)}
style={{
  cursor: "pointer",
  outline: selectedFilter === card.id
    ? "2px solid #173b57"
    : "none",
  outlineOffset: "2px",
}}      
        >
          <div className={styles.summaryCardTop}>
            <span className={styles.summaryTitle}>
              {card.title}
            </span>

            <span className={styles.summaryIcon} aria-hidden="true">
              {card.icon}
            </span>
          </div>

          <strong className={styles.summaryValue}>
            {card.value}
          </strong>

          <span className={styles.summaryDescription}>
            {card.description}
          </span>
        </article>
      ))}
    </section>
  );
}

export default InventorySummary;
