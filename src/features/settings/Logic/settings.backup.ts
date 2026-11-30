import * as XLSX from "xlsx";
import { getSettings, getUsers } from "./settings.storage";

function parseStoredArray(key: string): Record<string, unknown>[] {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is Record<string, unknown> =>
            typeof item === "object" && item !== null
        )
      : [];
  } catch {
    return [];
  }
}

function appendSheet(
  workbook: XLSX.WorkBook,
  name: string,
  rows: unknown[]
) {
  const worksheet = XLSX.utils.json_to_sheet(
    rows as Record<string, unknown>[]
  );
  XLSX.utils.book_append_sheet(workbook, worksheet, name.slice(0, 31));
}

export function exportCompleteBackup(language: "ar" | "en") {
  const workbook = XLSX.utils.book_new();

  appendSheet(workbook, language === "ar" ? "الإعدادات" : "Settings", [
    getSettings(),
  ]);
  appendSheet(workbook, language === "ar" ? "المستخدمون" : "Users", getUsers());
  appendSheet(
    workbook,
    language === "ar" ? "المخزون" : "Inventory",
    parseStoredArray("inventoryItems")
  );
  appendSheet(
    workbook,
    language === "ar" ? "حركات المخزون" : "Stock Movements",
    parseStoredArray("stockMovements")
  );
  appendSheet(
    workbook,
    language === "ar" ? "طلبات الصرف" : "Stock Requests",
    parseStoredArray("stockRequests")
  );
  appendSheet(
    workbook,
    language === "ar" ? "المشروعات" : "Projects",
    parseStoredArray("projects")
  );
  appendSheet(
    workbook,
    language === "ar" ? "العملاء" : "Customers",
    parseStoredArray("customers")
  );

  const date = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(
    workbook,
    language === "ar"
      ? `نسخة-احتياطية-${date}.xlsx`
      : `Backup-${date}.xlsx`
  );
}
