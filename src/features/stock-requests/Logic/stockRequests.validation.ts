type StockRequestValidationInput = {
  projectName: string;
  requesterName: string;
  quantity: number;
  requestDate: string;
  availableQuantity: number;
};

export function validateStockRequest(
  data: StockRequestValidationInput,
  ar: boolean
): string | null {
  if (!data.projectName.trim()) {
    return ar ? "اسم المشروع مطلوب" : "Project name is required";
  }

  if (!data.requesterName.trim()) {
    return ar ? "اسم مقدم الطلب مطلوب" : "Requester name is required";
  }

  if (!Number.isInteger(data.quantity) || data.quantity <= 0) {
    return ar ? "أدخلي كمية صحيحة" : "Enter a valid quantity";
  }

  if (data.quantity > data.availableQuantity) {
    return ar
      ? "الكمية المطلوبة أكبر من الكمية المتاحة"
      : "Requested quantity exceeds available stock";
  }

  if (!data.requestDate) {
    return ar ? "تاريخ الطلب مطلوب" : "Request date is required";
  }

  return null;
}