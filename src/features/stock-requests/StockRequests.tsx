import { useState } from "react";
import styles from "./css/StockRequests.module.css";
import StockRequestsHeader from "./components/StockRequestsHeader";
import StockRequestsSummary from "./components/StockRequestsSummary";
import StockRequestsTable from "./components/StockRequestsTable";
import StockRequestModal from "./components/StockRequestModal";
import StockRequestsFilters, {
  type StockRequestStatusFilter,
} from "./components/StockRequestsFilters";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { useLanguage } from "../../pages/dashboard/Logic/language-context";
import { useInventory } from "../inventory/Logic/useInventory";
import { useStockRequests } from "./Logic/useStockRequests";
import type { StockRequest } from "./Logic/stockRequests.types";
import { formatConfiguredDate } from "../settings/Logic/settings.storage";

function StockRequests() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const { items, setItems, setMovements } = useInventory();
  const {
    requests,
    saveRequest,
    deleteRequest,
    restoreDeliveredQuantity,
  } = useStockRequests({
    items,
    setItems,
    setMovements,
    ar,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<StockRequest | null>(null);
  const [requestToDelete, setRequestToDelete] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StockRequestStatusFilter>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  function closeModal() {
    setIsModalOpen(false);
    setEditingRequest(null);
  }

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      !normalizedSearch ||
      request.itemName.toLocaleLowerCase().includes(normalizedSearch) ||
      request.projectName.toLocaleLowerCase().includes(normalizedSearch) ||
      request.requesterName.toLocaleLowerCase().includes(normalizedSearch);
    const matchesStatus =
      statusFilter === "all" || request.status === statusFilter;
    const matchesDateFrom =
      !dateFrom || request.requestDate >= dateFrom;
    const matchesDateTo =
      !dateTo || request.requestDate <= dateTo;

    return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo;
  });

  return (
    <main className={styles.page}>
      <StockRequestsHeader
        onAddRequest={() => {
          setEditingRequest(null);
          setIsModalOpen(true);
        }}
      />

      <StockRequestsSummary
        totalRequests={requests.length}
        pendingRequests={
          requests.filter((request) => request.status === "pending").length
        }
        issuedRequests={
          requests.filter((request) => request.status === "issued").length
        }
      />

      <StockRequestsFilters
        search={search}
        status={statusFilter}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
      />

      <StockRequestsTable
        requests={filteredRequests}
        onEdit={(request) => {
          setEditingRequest(request);
          setIsModalOpen(true);
        }}
        onDelete={setRequestToDelete}
      />

      {isModalOpen && (
        <StockRequestModal
          initialRequest={editingRequest}
          items={
            editingRequest?.status === "issued"
              ? restoreDeliveredQuantity(items, editingRequest)
              : items
          }
          onClose={closeModal}
          onSubmit={(requestData) =>
            saveRequest(requestData, editingRequest)
          }
        />
      )}

      <ConfirmDialog
        isOpen={requestToDelete !== null}
        title={ar ? "تأكيد حذف الطلب" : "Confirm Request Deletion"}
        message={
          ar
            ? "هل أنت متأكد من حذف طلب الصرف هذا؟"
            : "Are you sure you want to delete this stock request?"
        }
        cancelLabel={ar ? "إلغاء" : "Cancel"}
        confirmLabel={ar ? "تأكيد الحذف" : "Delete"}
        onCancel={() => setRequestToDelete(null)}
        onConfirm={() => {
          if (requestToDelete !== null) {
            deleteRequest(requestToDelete);
          }
          setRequestToDelete(null);
        }}
      />
    </main>
  );
}

export default StockRequests;
