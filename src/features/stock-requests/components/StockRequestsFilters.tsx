import styles from "../css/StockRequestsFilters.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

export type StockRequestStatusFilter =
  | "all"
  | "pending"
  | "approved"
  | "rejected"
  | "issued";

type Props = {
  search: string;
  status: StockRequestStatusFilter;
  dateFrom: string;
  dateTo: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StockRequestStatusFilter) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

function StockRequestsFilters({
  search,
  status,
  dateFrom,
  dateTo,
  onSearchChange,
  onStatusChange,
  onDateFromChange,
  onDateToChange,
}: Props) {
  const { language, direction } = useLanguage();
  const ar = language === "ar";

  return (
    <div className={styles.filters} dir={direction}>
      <input
        className={styles.search}
        type="search"
        value={search}
        lang={language}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={
          ar
            ? "ابحث باسم الصنف، المشروع أو مقدم الطلب..."
            : "Search item, project or requester..."
        }
      />

      <select
        value={status}
        lang={language}
        onChange={(event) =>
          onStatusChange(event.target.value as StockRequestStatusFilter)
        }
      >
        <option value="all">{ar ? "كل الحالات" : "All statuses"}</option>
        <option value="pending">{ar ? "قيد الانتظار" : "Pending"}</option>
        <option value="approved">{ar ? "تمت الموافقة" : "Approved"}</option>
        <option value="rejected">{ar ? "مرفوض" : "Rejected"}</option>
        <option value="issued">{ar ? "تم التسليم" : "Delivered"}</option>
      </select>

      <input
        type="date"
        value={dateFrom}
        lang={language}
        onChange={(event) => onDateFromChange(event.target.value)}
        aria-label={ar ? "من تاريخ" : "From date"}
      />

      <input
        type="date"
        value={dateTo}
        lang={language}
        onChange={(event) => onDateToChange(event.target.value)}
        aria-label={ar ? "إلى تاريخ" : "To date"}
      />
    </div>
  );
}

export default StockRequestsFilters;