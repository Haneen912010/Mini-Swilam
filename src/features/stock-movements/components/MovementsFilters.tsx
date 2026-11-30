
import styles from "./css/MovementsFilters.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type Props = {
  search: string;
  setSearch: (value: string) => void;
  type: "all" | "in" | "out";
  setType: (value: "all" | "in" | "out") => void;
  dateFrom: string;
  setDateFrom: (value: string) => void;
  dateTo: string;
  setDateTo: (value: string) => void;
};

function MovementsFilters({
  search,
  setSearch,
  type,
  setType,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
}: Props) {
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";

  return (
    <div className={styles.filters} dir={direction}>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        lang={language}
        placeholder={isArabic ? "ابحث باسم الصنف أو الكود..." : "Search by item name or code..."}
      />

      <select
        value={type}
        lang={language}
        onChange={(e) => setType(e.target.value as Props["type"])}
      >
        <option value="all">{isArabic ? "كل الحركات" : "All movements"}</option>
        <option value="in">{isArabic ? "الوارد" : "Incoming"}</option>
        <option value="out">{isArabic ? "المنصرف" : "Outgoing"}</option>
      </select>

      <input
        type="date"
        value={dateFrom}
        lang={language}
        onChange={(e) => setDateFrom(e.target.value)}
        aria-label={isArabic ? "من تاريخ" : "From date"}
      />

      <input
        type="date"
        value={dateTo}
        lang={language}
        onChange={(e) => setDateTo(e.target.value)}
        aria-label={isArabic ? "إلى تاريخ" : "To date"}
      />
    </div>
  );
}

export default MovementsFilters;
