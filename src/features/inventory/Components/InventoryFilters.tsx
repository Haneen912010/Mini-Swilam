
import type { InventoryTab } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type InventoryFiltersProps = {
  activeTab: InventoryTab;
  searchTerm: string;
  onTabChange: (tab: InventoryTab) => void;
  onSearchChange: (value: string) => void;
};

function InventoryFilters({
  activeTab,
  searchTerm,
  onTabChange,
  onSearchChange,
}: InventoryFiltersProps) {
  const { t } = useLanguage();
  const tabs: { label: string; value: InventoryTab }[] = [
    { label: t("allItems"), value: "all" },
    { label: t("available"), value: "in-stock" },
    { label: t("lowStock"), value: "low-stock" },
    { label: t("outOfStock"), value: "out-of-stock" },
    { label: t("discontinuedItems"), value: "discontinued" },
  ];

  return (
    <section className={styles.filtersSection}>
      <div className={styles.tabsList}>
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={
              activeTab === tab.value
                ? styles.activeTab
                : styles.filterTab
            }
            onClick={() => onTabChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon} aria-hidden="true">
          ⌕
        </span>

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("searchInventory")}
          aria-label={t("searchInventory")}
        />
      </div>
    </section>
  );
}

export default InventoryFilters;
