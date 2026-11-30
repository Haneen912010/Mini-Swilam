
import { useState } from "react";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import type { StockRequest } from "../Logic/stockRequests.types";
import css from "../css/StockRequestModal.module.css";
import type { InventoryItem } from "../../inventory/Logic/inventory.types";
import { getSettings } from "../../settings/Logic/settings.storage";

type StockRequestModalProps = {
  onClose: () => void;
  onSubmit: (request: Omit<StockRequest, "id">) => string | null;
  initialRequest?: StockRequest | null;
  items: InventoryItem[];
};

function StockRequestModal({
  onClose,
  onSubmit,
  initialRequest,
  items,
}: StockRequestModalProps) {
  const { language, direction } = useLanguage();
  const ar = language === "ar";
  const settings = getSettings();
  const isEditing = !!initialRequest;
  const [selectedItemId, setSelectedItemId] = useState(
  initialRequest?.itemId
    ? String(initialRequest.itemId)
    : ""
);
const selectedItem = items.find(
  (item)=>item.id===Number(selectedItemId)
); 
const availableQuantity = selectedItem
  ? Math.max(0, selectedItem.quantity)
  : 0;


  const [projectName, setProjectName] = useState(initialRequest?.projectName ?? "");
  const [requesterName, setRequesterName] = useState(initialRequest?.requesterName ?? "");
  // const [itemName, setItemName] = useState(initialRequest?.itemName ?? "");
  const [quantity, setQuantity] = useState(initialRequest ? String(initialRequest.quantity) : "");
  const [error, setError] = useState("");
  const [requestDate, setRequestDate] = useState(
    initialRequest?.requestDate ?? new Date().toISOString().split("T")[0]
  );
  const [status, setStatus] = useState<StockRequest["status"]>(
    initialRequest?.status ?? "pending"
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedQuantity = Number(quantity);

    if (
      !projectName.trim() ||
      !requesterName.trim() ||
      !selectedItem ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity <= 0 ||
      parsedQuantity > settings.maxRequestQuantity ||
      parsedQuantity > availableQuantity ||
      !requestDate
    ) {
      setError(
        ar
          ? "تحقق من البيانات والكمية المتاحة في المخزون"
          : "Check the data and available inventory quantity"
      );
      return;
    }

    const submitError = onSubmit({
      projectName: projectName.trim(),
      requesterName: requesterName.trim(),
     itemId: selectedItem.id,
itemName: selectedItem.name,
      quantity: parsedQuantity,
      requestDate,
      status,
    });

    if (submitError) {
      setError(submitError);
      return;
    }

    onClose();
  }

  return (
    <div className={css.overlay} onClick={onClose}>
      <section
        className={css.modal}
        dir={direction}
        lang={language}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stock-request-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className={css.header}>
          <div>
            <h2 id="stock-request-title">
              {isEditing
                ? ar ? "تعديل طلب الصرف" : "Edit Stock Request"
                : ar ? "إنشاء طلب صرف جديد" : "New Stock Request"}
            </h2>
            <p>
              {isEditing
                ? ar ? "عدلي بيانات طلب صرف المخزون" : "Update stock request details"
                : ar ? "أدخلي بيانات طلب صرف المخزون" : "Enter stock request details"}
            </p>
          </div>

          <button
            type="button"
            className={css.closeButton}
            onClick={onClose}
            aria-label={ar ? "إغلاق" : "Close"}
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit} lang={language}>
          <div className={css.formGrid}>
            <label>
              {ar ? "اسم المشروع" : "Project Name"}
              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
                placeholder={ar ? "اسم المشروع" : "Project name"}
              />
            </label>

            <label>
              {ar ? "مقدم الطلب" : "Requester"}
              <input
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                required
                placeholder={ar ? "اسم مقدم الطلب" : "Requester name"}
              />
            </label>

           <label>
  {ar ? "الصنف" : "Item"}
  <select
    value={selectedItemId}
    onChange={(e) => {
      setSelectedItemId(e.target.value);
      setError("");
    }}
    required
  >
    <option value="">
      {ar ? "اختاري الصنف" : "Select item"}
    </option>

    {items.map((item) => (
      <option key={item.id} value={item.id}>
        {item.name} — {ar ? "المتاح" : "Available"} {item.quantity} {item.unit}
      </option>
    ))}
  </select>
</label>

            <label>
              {ar ? "الكمية" : "Quantity"}
              <input
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                placeholder="0"
              />
            </label>

            <label className={css.fullWidth}>
              {ar ? "تاريخ الطلب" : "Request Date"}
              <input
                type="date"
                value={requestDate}
                onChange={(e) => setRequestDate(e.target.value)}
                required
              />
            </label>

            <label className={css.fullWidth}>
              {ar ? "حالة الطلب" : "Request Status"}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as StockRequest["status"])}
              >
                <option value="pending">{ar ? "قيد الانتظار" : "Pending"}</option>
                <option value="approved">{ar ? "تمت الموافقة" : "Approved"}</option>
                <option value="rejected">{ar ? "مرفوض" : "Rejected"}</option>
                <option value="issued">{ar ? "تم التسليم" : "Delivered"}</option>
              </select>
            </label>
          </div>

          {error && (
            <p className={css.error} role="alert">
              {error}
            </p>
          )}

          <footer className={css.actions}>
            <button type="button" className={css.cancelButton} onClick={onClose}>
              {ar ? "إلغاء" : "Cancel"}
            </button>

            <button type="submit" className={css.submitButton}>
              {isEditing
                ? ar ? "حفظ التعديلات" : "Save Changes"
                : ar ? "إنشاء الطلب" : "Create Request"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export default StockRequestModal;
