
import { useMemo, useState } from "react";
import type { InventoryItem, InventoryTab } from "./inventory.types";

export type SummaryFilter = "all" | "quantities" | "value" | "restock";

function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\s+/g, " ");
}

export function useInventoryFilters(
  items: InventoryItem[],
  selectedFilter: SummaryFilter
) {
  const [activeTab, setActiveTab] = useState<InventoryTab>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    const search = normalizeSearchText(searchTerm);

    return items.filter((item) => {
      const quantity = item.firstGrade + item.secondGrade + item.thirdGrade;
      const value = quantity * item.unitCost;

      const matchesCard =
        selectedFilter === "all" ||
        (selectedFilter === "quantities" && quantity > 0) ||
        (selectedFilter === "value" && value > 0) ||
        (selectedFilter === "restock" &&
          ["low-stock", "out-of-stock"].includes(item.status));

      const matchesTab = activeTab === "all" || item.status === activeTab;
      const matchesSearch = [item.name, item.sku, item.category]
        .some((value) => normalizeSearchText(value).includes(search));

      return matchesCard && matchesTab && matchesSearch;
    });
  }, [items, selectedFilter, activeTab, searchTerm]);

  return {
    activeTab,
    setActiveTab,
    searchTerm,
    setSearchTerm,
    filteredItems,
  };
}
