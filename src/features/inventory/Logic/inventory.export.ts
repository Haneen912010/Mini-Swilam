
import * as XLSX from "xlsx";
import type { InventoryItem } from "./inventory.types";

export function exportInventoryToExcel(
  items: InventoryItem[],
  language: string
) {
  const isArabic = language === "ar";

  const headers = isArabic
    ? [
        "اسم الصنف", "كود الصنف", "التصنيف",
        "الدرجة الأولى", "الدرجة الثانية", "الدرجة الثالثة",
        "إجمالي الكمية", "المحجوز", "المتاح",
        "تكلفة الوحدة", "إجمالي القيمة", "حالة المخزون",
        "آخر تحديث",
      ]
    : [
        "Item Name", "SKU", "Category",
        "First Grade", "Second Grade", "Third Grade",
        "Total Quantity", "Reserved", "Available",
        "Unit Cost", "Total Value", "Stock Status",
        "Last Updated",
      ];

  const rows = items.map((item) => {
    const total = item.firstGrade + item.secondGrade + item.thirdGrade;

    return [
      item.name,
      item.sku,
      item.category,
      item.firstGrade,
      item.secondGrade,
      item.thirdGrade,
      total,
      item.reserved,
      total - item.reserved,
      item.unitCost,
      total * item.unitCost,
      item.status,
      item.lastUpdated,
    ];
  });

  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);

  worksheet["!cols"] = headers.map(() => ({ wch: 18 }));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    isArabic ? "المخزون" : "Inventory"
  );

  const date = new Date().toISOString().slice(0, 10);
  const fileName = isArabic
    ? `تقرير-المخزون-${date}.xlsx`
    : `Inventory-Report-${date}.xlsx`;

  XLSX.writeFile(workbook, fileName);
}
