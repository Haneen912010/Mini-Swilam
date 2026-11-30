
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import css from "../css/StockRequestsSummary.module.css";

type StockRequestsSummaryProps = {
  totalRequests: number;
  pendingRequests: number;
  issuedRequests: number;
};

function StockRequestsSummary({
  totalRequests,
  pendingRequests,
  issuedRequests,
}: StockRequestsSummaryProps) {
  const { language, direction } = useLanguage();
  const ar = language === "ar";

  return (
    <section className={css.summary} dir={direction}>
      <div className={css.card}>
        <span>{ar ? "إجمالي الطلبات" : "Total Requests"}</span>
        <strong>{totalRequests}</strong>
      </div>

      <div className={css.card}>
        <span>{ar ? "قيد الانتظار" : "Pending"}</span>
        <strong>{pendingRequests}</strong>
      </div>

      <div className={css.card}>
        <span>{ar ? "تم الصرف" : "Issued"}</span>
        <strong>{issuedRequests}</strong>
      </div>
    </section>
  );
}

export default StockRequestsSummary;
