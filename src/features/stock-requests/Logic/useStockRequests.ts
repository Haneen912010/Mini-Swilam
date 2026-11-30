
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { StockRequest } from "./stockRequests.types";
import type {
  InventoryItem,
  StockMovement,
} from "../../inventory/Logic/inventory.types";
import {
  restoreDeliveredQuantity,
  deductDeliveredQuantity,
  subtractRequestQuantity,
} from "./stockRequests.helpers";
import { getSettings } from "../../settings/Logic/settings.storage";

type UseStockRequestsProps = {
  items: InventoryItem[];
  setItems: Dispatch<SetStateAction<InventoryItem[]>>;
  setMovements: Dispatch<SetStateAction<StockMovement[]>>;
  ar: boolean;
};

export function useStockRequests({
  items,
  setItems,
  setMovements,
  ar,
}: UseStockRequestsProps) {
  const [requests, setRequests] = useState<StockRequest[]>(() => {
    try {
      const savedRequests = localStorage.getItem("stockRequests");

      if (!savedRequests) return [];

      const parsedRequests: unknown = JSON.parse(savedRequests);

      return Array.isArray(parsedRequests)
        ? (parsedRequests as StockRequest[])
        : [];
    } catch {
      localStorage.removeItem("stockRequests");
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("stockRequests", JSON.stringify(requests));
  }, [requests]);

  function saveRequest(
    requestData: Omit<StockRequest, "id">,
    editingRequest: StockRequest | null
  ): string | null {
    const settings = getSettings();
    if (
      editingRequest?.status === "issued" &&
      requestData.status !== "issued" &&
      !settings.allowCancelIssued
    ) {
      return ar
        ? "إلغاء طلب تم تسليمه غير مسموح به من الإعدادات"
        : "Cancelling an issued request is disabled in settings";
    }

    if (
      editingRequest?.status === "approved" &&
      !settings.allowEditApproved
    ) {
      return ar
        ? "تعديل طلب تمت الموافقة عليه غير مسموح به من الإعدادات"
        : "Editing an approved request is disabled in settings";
    }
    let adjustedItems = editingRequest
      ? restoreDeliveredQuantity(items, editingRequest)
      : items;

    const validationError = deductDeliveredQuantity(
      adjustedItems,
      requestData,
      ar
    );
    if (validationError) return validationError;

    if (requestData.quantity > settings.maxRequestQuantity) {
      return ar
        ? `الكمية القصوى المسموحة هي ${settings.maxRequestQuantity}`
        : `Maximum allowed quantity is ${settings.maxRequestQuantity}`;
    }

    if (
      settings.requireApproval &&
      requestData.status === "issued" &&
      editingRequest?.status !== "approved"
    ) {
      return ar
        ? "يجب الموافقة على طلب الصرف قبل التسليم"
        : "The stock request must be approved before delivery";
    }

    adjustedItems = subtractRequestQuantity(adjustedItems, requestData);

    if (editingRequest) {
      setRequests((current) =>
        current.map((request) =>
          request.id === editingRequest.id
            ? { id: editingRequest.id, ...requestData }
            : request
        )
      );
    } else {
      setRequests((current) => [
        { id: Date.now(), ...requestData },
        ...current,
      ]);
    }

    setItems(adjustedItems);

    const deliveryChanged =
      !!editingRequest &&
      (editingRequest.status !== "issued" ||
        requestData.status !== "issued" ||
        editingRequest.itemId !== requestData.itemId ||
        editingRequest.quantity !== requestData.quantity);

    if (editingRequest?.status === "issued" && deliveryChanged) {
      setMovements((current) => [
        {
          id: Date.now(),
          itemId: editingRequest.itemId ?? 0,
          type: "in",
          grade: editingRequest.grade ?? null,
          quantity: editingRequest.quantity,
          date: editingRequest.requestDate,
          note: ar
            ? "إلغاء أو تعديل تسليم طلب صرف"
            : "Cancelled or edited stock request delivery",
        },
        ...current,
      ]);
    }

    if (
      requestData.status === "issued" &&
      (!editingRequest ||
        editingRequest.status !== "issued" ||
        deliveryChanged)
    ) {
      setMovements((current) => [
        {
          id: Date.now() + 1,
          itemId: requestData.itemId ?? 0,
          type: "out",
          grade: null,
          quantity: requestData.quantity,
          date: requestData.requestDate,
          note: ar ? "تسليم طلب صرف" : "Stock request delivery",
        },
        ...current,
      ]);
    }

    return null;
  }

  function deleteRequest(id: number) {
    const request = requests.find((item) => item.id === id);

    if (request?.status === "issued") {
      if (!getSettings().allowCancelIssued) {
        return;
      }
      setItems((current) => restoreDeliveredQuantity(current, request));
      setMovements((current) => [
        {
          id: Date.now(),
          itemId: request.itemId ?? 0,
          type: "in",
          grade: null,
          quantity: request.quantity,
          date: request.requestDate,
          note: ar
            ? "إلغاء تسليم طلب صرف محذوف"
            : "Deleted stock request delivery",
        },
        ...current,
      ]);
    }

    setRequests((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  return {
    requests,
    saveRequest,
    deleteRequest,
    restoreDeliveredQuantity,
  };
}
