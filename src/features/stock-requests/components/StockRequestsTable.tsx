
import type { StockRequest } from "../Logic/stockRequests.types";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import css from "../css/StockRequestsTable.module.css";
import { formatConfiguredDate } from "../../settings/Logic/settings.storage";

type StockRequestsTableProps = {
  requests: StockRequest[];
  onEdit: (request: StockRequest) => void;
  onDelete: (id: number) => void;
};

function StockRequestsTable({ requests, onEdit, onDelete }: StockRequestsTableProps) {
  const { language, direction } = useLanguage();
  const ar = language === "ar";

  const statusLabels = {
    pending: ar ? "قيد الانتظار" : "Pending",
    approved: ar ? "تمت الموافقة" : "Approved",
    rejected: ar ? "مرفوض" : "Rejected",
  issued: ar ? "تم التسليم" : "Delivered",
  };

  return (
    <section className={css.tableSection} dir={direction}>
      <h2>{ar ? "سجل طلبات الصرف" : "Stock Requests History"}</h2>

      {requests.length === 0 ? (
        <div className={css.empty}>
          {ar ? "لا توجد طلبات صرف حتى الآن" : "No requests yet"}
        </div>
      ) : (
        <div className={css.tableWrapper}>
          <table className={css.table}>
            <thead>
              <tr>
                <th>{ar ? "رقم الطلب" : "Request ID"}</th>
                <th>{ar ? "المشروع" : "Project"}</th>
                <th>{ar ? "مقدم الطلب" : "Requester"}</th>
                <th>{ar ? "الصنف" : "Item"}</th>
                <th>{ar ? "الكمية" : "Quantity"}</th>
                <th>{ar ? "التاريخ" : "Date"}</th>
                <th>{ar ? "الحالة" : "Status"}</th>
                <th>{ar ? "الإجراءات" : "Actions"}</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>#{request.id}</td>
                  <td>{request.projectName}</td>
                  <td>{request.requesterName}</td>
                  <td>{request.itemName}</td>
                  <td>{request.quantity}</td>
                  <td>{formatConfiguredDate(request.requestDate)}</td>
                  <td>{statusLabels[request.status]}</td>
                  <td>
                    <div className={css.tableActions}>
                      <button
                        type="button"
                        className={css.editButton}
                        onClick={() => onEdit(request)}
                        aria-label={ar ? `تعديل الطلب ${request.id}` : `Edit request ${request.id}`}
                        title={ar ? "تعديل" : "Edit"}
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        className={css.deleteButton}
                        onClick={() => onDelete(request.id)}
                        aria-label={ar ? `حذف الطلب ${request.id}` : `Delete request ${request.id}`}
                        title={ar ? "حذف" : "Delete"}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StockRequestsTable;
