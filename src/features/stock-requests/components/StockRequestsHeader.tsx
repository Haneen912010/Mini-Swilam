
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import css from "../css/StockRequestsHeader.module.css";

type StockRequestsHeaderProps = {
  onAddRequest: () => void;
};

function StockRequestsHeader({
  onAddRequest,
}: StockRequestsHeaderProps) {
  const { language, direction } = useLanguage();
  const ar = language === "ar";

  return (
    <header className={css.header} dir={direction}>
      <div className={css.titleGroup}>
        <h1>{ar ? "طلبات الصرف" : "Stock Requests"}</h1>
        <p>
          {ar
            ? "إدارة ومتابعة طلبات صرف المخزون"
            : "Manage and track stock issue requests"}
        </p>
      </div>

      <button
        type="button"
        className={css.addButton}
        onClick={onAddRequest}
      >
        <span>+</span>
        {ar ? "طلب صرف جديد" : "New Request"}
      </button>
    </header>
  );
}

export default StockRequestsHeader;
